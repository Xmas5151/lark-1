import { COOKIE_NAME, ADMIN_COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { notifyOwner } from "./_core/notification";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { ENV } from "./_core/env";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  getAdminByUsername,
  updateAdminLastLogin,
  insertWritingSubmission,
  insertInterviewBooking,
  countWritingSubmissions,
  countNormalWritingSubmissions,
  countActiveNormalWritingSubmissions,
  countInterviewBookings,
  countActiveInterviewBookings,
  listWritingSubmissions,
  listInterviewBookings,
  updateWritingSubmission,
  updateInterviewBooking,
  bindStudentSchool,
  listStudentSchools,
  removeStudentSchool,
  getStudentWritingProgress,
  getStudentInterviewProgress,
  getMyBookings,
  getMyWritingSubmissions,
  getChecklistProgress,
  toggleChecklistItem,
  listAllStudents,
  setSchoolReminder,
  getSchoolById,
  updateUserStudentProfile,
  getEjuScores,
  upsertEjuScores,
  listApplicationPlans,
  countApplicationPlans,
  addApplicationPlan,
  removeApplicationPlan,
  updateApplicationPlanManualDates,
  listLarkUniversities,
  listLarkAdmissionSchedules,
  getLarkSyncConfig,
  upsertLarkSyncConfig,
} from "./db";
import { invokeLLM } from "./_core/llm";
import { createHeartbeatJob, updateHeartbeatJob, deleteHeartbeatJob, listHeartbeatJobs } from "./_core/heartbeat";
import { universities } from "../client/src/data/universities";
import type { FacultyInfo, University } from "../client/src/data/universities";
import { admissionEvents } from "../client/src/data/admissionSchedule";

/** 每个学员+大学+学部组合的普通志望理由书免费修改次数上限 */
const FREE_WRITING_LIMIT = 2;
/** 每个学员同时进行中的普通志望理由书修改上限；修改完毕后释放名额 */
const ACTIVE_NORMAL_WRITING_LIMIT = 3;
/** 每个微信号+大学+学部组合的免费服务次数上限（面试等旧流程保留） */
const FREE_LIMIT = 2;

function daysUntil(dateStr: string | null | undefined): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function getScheduleDate(university: string, faculty: string, kind: "deadline" | "interview"): string | null {
  const event = admissionEvents.find((item) => item.university === university);
  if (!event) return null;
  if (kind === "interview") {
    return event.faculties.find((item) => item.faculty === faculty)?.interviewDate ?? null;
  }
  const deadlineCandidates = [event.applicationEndOnline, event.applicationEndDoc].filter(Boolean) as string[];
  if (deadlineCandidates.length === 0) return null;
  const withDays = deadlineCandidates
    .map((value) => ({ value, days: daysUntil(value) }))
    .filter((item): item is { value: string; days: number } => item.days !== null)
    .sort((a, b) => {
      if (a.days >= 0 && b.days < 0) return -1;
      if (a.days < 0 && b.days >= 0) return 1;
      return a.days >= 0 ? a.days - b.days : b.days - a.days;
    });
  return withDays[0]?.value ?? deadlineCandidates[0] ?? null;
}

async function getStudentServiceDate(userOpenId: string, university: string, faculty: string, kind: "deadline" | "interview"): Promise<string | null> {
  const schools = await listStudentSchools(userOpenId);
  const school = schools.find((item) => item.university === university && item.faculty === faculty);
  const schoolManualDate = kind === "deadline" ? school?.manualDeadlineDate : school?.manualInterviewDate;
  if (schoolManualDate) return schoolManualDate;

  const plans = await listApplicationPlans(userOpenId);
  const plan = plans.find((item) => item.university === university && item.faculty === faculty)
    ?? plans.find((item) => item.university === university);
  const planManualDate = kind === "deadline" ? plan?.manualDeadlineDate : plan?.manualInterviewDate;
  return planManualDate || getScheduleDate(university, faculty, kind);
}

function ensureDateSubmissionAllowed(dateStr: string | null, thresholdDays: number, serviceLabel: string, dateLabel: string) {
  const remainingDays = daysUntil(dateStr);
  if (remainingDays === null) return;
  if (remainingDays <= thresholdDays) {
    const reason = remainingDays < 0 ? "已截止" : `仅剩 ${remainingDays} 天`;
    throw new TRPCError({
      code: "FORBIDDEN",
      message: `${serviceLabel}距${dateLabel}${thresholdDays}天内或已截止无法提交（当前${reason}）。请联系客服确认是否仍可处理。`,
    });
  }
}

type AiSchoolRecommendation = {
  university: string;
  faculty: string;
  dept?: string;
  tier: "reach" | "match" | "safety";
  reason: string;
  hasMotivationLetter: number;
  hasInterview: number;
};

type AiRecommendInput = {
  subject: "liberal_arts" | "science";
  jpScore?: number;
  socialScore?: number;
  math1Score?: number;
  science1Score?: number;
  science2Score?: number;
  math2Score?: number;
  englishScore?: number;
  scoreBasis?: "actual" | "target";
};

type RankedFaculty = {
  university: University;
  faculty: FacultyInfo;
  diff: number;
  tier: "reach" | "match" | "safety";
};

const RECOMMENDATION_TARGETS: Record<"reach" | "match" | "safety", number> = {
  reach: 3,
  match: 4,
  safety: 3,
};

function getRecommendationTotal(input: AiRecommendInput) {
  const jpScore = input.jpScore ?? 0;
  return input.subject === "liberal_arts"
    ? jpScore + (input.socialScore ?? 0) + (input.math1Score ?? 0)
    : jpScore + (input.science1Score ?? 0) + (input.science2Score ?? 0) + (input.math2Score ?? 0);
}

function classifyRecommendationTier(diff: number): "reach" | "match" | "safety" {
  if (diff > 25) return "reach";
  if (diff < -45) return "safety";
  return "match";
}

function sortRankedFaculty(a: RankedFaculty, b: RankedFaculty) {
  if (a.tier === "reach") return a.diff - b.diff;
  if (a.tier === "safety") return Math.abs(b.diff) - Math.abs(a.diff);
  return Math.abs(a.diff) - Math.abs(b.diff);
}

function formatRecommendationReason(item: RankedFaculty, total: number, basis: "actual" | "target") {
  const scoreMin = item.faculty.scoreMin ?? 0;
  const basisLabel = basis === "actual" ? "实际总分" : "目标总分";
  const letter = item.faculty.motivationLetter.includes("需要") ? "需志望理由书" : "志望理由书要求较轻";
  if (item.tier === "reach") {
    return `${basisLabel}${total}，参考线${scoreMin}，适合冲刺；${letter}`;
  }
  if (item.tier === "safety") {
    return `${basisLabel}${total}高于参考线${scoreMin}，可作保底；${letter}`;
  }
  return `${basisLabel}${total}接近参考线${scoreMin}，匹配度较高；${letter}`;
}

function buildScoreBasedAiRecommendations(input: AiRecommendInput): AiSchoolRecommendation[] {
  const total = getRecommendationTotal(input);
  const basis = input.scoreBasis ?? "actual";
  if (total <= 0) return [];

  const candidates: RankedFaculty[] = [];
  for (const university of universities) {
    for (const faculty of university.faculties) {
      if (faculty.scoreMin === null) continue;
      const diff = faculty.scoreMin - total;
      const tier = classifyRecommendationTier(diff);
      candidates.push({ university, faculty, diff, tier });
    }
  }

  const selected: RankedFaculty[] = [];
  const used = new Set<string>();
  const pickFromTier = (tier: "reach" | "match" | "safety", limit: number) => {
    const tierCandidates = candidates
      .filter((item) => item.tier === tier)
      .sort(sortRankedFaculty);
    for (const item of tierCandidates) {
      if (selected.filter((rec) => rec.tier === tier).length >= limit) break;
      const key = `${item.university.name}::${item.faculty.faculty}::${item.faculty.dept}`;
      if (used.has(key)) continue;
      used.add(key);
      selected.push(item);
    }
  };

  pickFromTier("reach", RECOMMENDATION_TARGETS.reach);
  pickFromTier("match", RECOMMENDATION_TARGETS.match);
  pickFromTier("safety", RECOMMENDATION_TARGETS.safety);

  if (selected.length < 10) {
    for (const item of [...candidates].sort((a, b) => Math.abs(a.diff) - Math.abs(b.diff))) {
      if (selected.length >= 10) break;
      const key = `${item.university.name}::${item.faculty.faculty}::${item.faculty.dept}`;
      if (used.has(key)) continue;
      used.add(key);
      selected.push(item);
    }
  }

  return selected
    .sort((a, b) => {
      const order = { reach: 0, match: 1, safety: 2 } as const;
      return order[a.tier] - order[b.tier] || sortRankedFaculty(a, b);
    })
    .slice(0, 10)
    .map((item) => ({
      university: item.university.name,
      faculty: item.faculty.faculty,
      dept: item.faculty.dept,
      tier: item.tier,
      reason: formatRecommendationReason(item, total, basis),
      hasMotivationLetter: item.faculty.motivationLetter.includes("需要") ? 1 : 0,
      hasInterview: item.faculty.examType.includes("面试") ? 1 : 0,
    }));
}

/** 管理员权限校验中间件（基于 Manus OAuth role） */
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "仅管理员可访问" });
  }
  return next({ ctx });
});

// ─── 管理员账号密码 JWT 工具 ───────────────────────────────────────────────────
function getAdminSecret() {
  return new TextEncoder().encode((ENV.cookieSecret || "admin-fallback-secret") + "-admin");
}

async function signAdminToken(adminId: number, username: string): Promise<string> {
  const expiresAt = Math.floor((Date.now() + ONE_YEAR_MS) / 1000);
  return new SignJWT({ adminId, username, type: "admin" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setExpirationTime(expiresAt)
    .sign(getAdminSecret());
}

async function verifyAdminToken(token: string | undefined): Promise<{ adminId: number; username: string } | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getAdminSecret(), { algorithms: ["HS256"] });
    if (payload.type !== "admin") return null;
    return { adminId: payload.adminId as number, username: payload.username as string };
  } catch {
    return null;
  }
}

/** 从请求中解析管理员身份 */
async function requireAdminSession(ctx: { req: import("express").Request; res: import("express").Response }) {
  const cookieHeader = ctx.req.headers.cookie ?? "";
  const cookies = Object.fromEntries(
    cookieHeader.split(";").map(c => {
      const [k, ...v] = c.trim().split("=");
      return [k, v.join("=")];
    })
  );
  const token = cookies[ADMIN_COOKIE_NAME];
  const admin = await verifyAdminToken(token);
  if (!admin) throw new TRPCError({ code: "UNAUTHORIZED", message: "管理员未登录，请先登录" });
  return admin;
}

const statusEnum = z.enum(["pending", "reviewing", "done"]);

type LarkUniversityRow = Awaited<ReturnType<typeof listLarkUniversities>>[number];
type LarkScheduleRow = Awaited<ReturnType<typeof listLarkAdmissionSchedules>>[number];

function universityRowsToApi(rows: LarkUniversityRow[]) {
  const grouped = new Map<string, {
    id: string;
    name: string;
    type: "国立" | "公立" | "私立";
    region: string;
    tier: "顶尖" | "高等级" | "中位校" | "保底校";
    tierRaw: string;
    faculties: Array<{
      faculty: string;
      dept: string;
      batch: string;
      examType: string;
      ejuJapanese: string;
      ejuMath: string;
      ejuSocial: string;
      ejuSessions: string;
      englishReq: string;
      motivationLetter: string;
      stats: Array<{ year: string; applicants: number; passed: number; rate: string }>;
      scoreMin: number | null;
      scoreMid: number | null;
      jpMin: number | null;
      jpMid: number | null;
      notes: string;
    }>;
  }>();
  for (const row of rows) {
    const key = row.universityName;
    if (!grouped.has(key)) {
      grouped.set(key, {
        id: row.universityName,
        name: row.universityName,
        type: row.type,
        region: row.region,
        tier: row.tier,
        tierRaw: row.tierRaw ?? row.tier,
        faculties: [],
      });
    }
    grouped.get(key)!.faculties.push({
      faculty: row.faculty,
      dept: row.dept ?? "",
      batch: row.batch ?? "",
      examType: row.examType ?? "",
      ejuJapanese: row.ejuJapanese ?? "",
      ejuMath: row.ejuMath ?? "",
      ejuSocial: row.ejuSocial ?? "",
      ejuSessions: row.ejuSessions ?? "",
      englishReq: row.englishReq ?? "",
      motivationLetter: row.motivationLetter ?? "",
      stats: [],
      scoreMin: row.scoreMin,
      scoreMid: row.scoreMid,
      jpMin: row.jpMin,
      jpMid: row.jpMid,
      notes: row.notes ?? "",
    });
  }
  return Array.from(grouped.values());
}

function scheduleRowsToApi(rows: LarkScheduleRow[]) {
  const grouped = new Map<string, {
    id: string;
    university: string;
    universityBase: string;
    type: "国立" | "公立" | "私立";
    region: string;
    tier: "顶尖" | "高等级" | "中位校" | "保底校";
    applicationStartOnline: string;
    applicationEndOnline: string;
    applicationStartDoc: string;
    applicationEndDoc: string;
    faculties: Array<{ faculty: string; dept: string; examDate: string; interviewDate: string; resultDate: string }>;
    recruitmentUrl?: string;
    recruitmentYear?: string;
  }>();
  for (const row of rows) {
    const key = row.university;
    if (!grouped.has(key)) {
      grouped.set(key, {
        id: row.university,
        university: row.university,
        universityBase: row.universityBase ?? row.university,
        type: row.type,
        region: row.region,
        tier: row.tier,
        applicationStartOnline: row.applicationStartOnline ?? "",
        applicationEndOnline: row.applicationEndOnline ?? "",
        applicationStartDoc: row.applicationStartDoc ?? "",
        applicationEndDoc: row.applicationEndDoc ?? "",
        faculties: [],
        recruitmentUrl: row.recruitmentUrl ?? undefined,
        recruitmentYear: row.recruitmentYear ?? undefined,
      });
    }
    grouped.get(key)!.faculties.push({
      faculty: row.faculty,
      dept: row.dept ?? "",
      examDate: row.examDate ?? "",
      interviewDate: row.interviewDate ?? "",
      resultDate: row.resultDate ?? "",
    });
  }
  return Array.from(grouped.values());
}

const subjectEnum = z.enum(["liberal_arts", "science"]);
const chineseNameSchema = z.string()
  .trim()
  .min(2, "请输入至少 2 个汉字的中文姓名")
  .max(20, "中文姓名不能超过 20 个汉字")
  .regex(/^[\u4e00-\u9fff·・•\s]+$/, "请输入简体中文姓名");

/**
 * 预留 CRM 学生信息核对接口。
 * 当前 CRM 代码尚未接入，因此先直接通过；后续只需要在此处替换为真实 CRM 查询逻辑。
 */
async function verifyStudentProfileWithCrm(input: { chineseName: string; subject: "liberal_arts" | "science" }) {
  return {
    verified: true,
    skipped: true,
    reason: "CRM 校验暂未接入，当前按需求直接放行",
    matchedStudentId: null as string | null,
    input,
  };
}

/** 需要完成首次学生资料登记后才能访问的学员业务接口。 */
const profileRequiredProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role === "admin" || ctx.user.profileCompleted === 1) {
    return next({ ctx });
  }
  throw new TRPCError({ code: "FORBIDDEN", message: "请先填写中文姓名和学科属性后再进入系统" });
});

export const appRouter = router({
  system: systemRouter,


  universities: router({
    list: publicProcedure.query(async () => {
      return universityRowsToApi(await listLarkUniversities());
    }),
  }),

  admissionSchedules: router({
    list: publicProcedure.query(async () => {
      return scheduleRowsToApi(await listLarkAdmissionSchedules());
    }),
  }),

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    completeProfile: protectedProcedure
      .input(z.object({
        chineseName: chineseNameSchema,
        subject: subjectEnum,
      }))
      .mutation(async ({ input, ctx }) => {
        const normalized = {
          chineseName: input.chineseName.replace(/\s+/g, ""),
          subject: input.subject,
        };
        const crmResult = await verifyStudentProfileWithCrm(normalized);
        if (!crmResult.verified) {
          throw new TRPCError({ code: "FORBIDDEN", message: "学生信息与 CRM 记录不一致，请联系老师处理" });
        }
        const updatedUser = await updateUserStudentProfile(ctx.user.openId, {
          ...normalized,
          profileCompleted: 1,
          crmVerified: 1,
          profileCompletedAt: new Date(),
          crmCheckedAt: new Date(),
        });
        return { success: true, user: updatedUser, crm: crmResult };
      }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ─── 志望理由书修改申请 ─────────────────────────────────────────────────────
  writing: router({
    getCount: profileRequiredProcedure
      .input(z.object({
        wechat: z.string().optional(),
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input, ctx }) => {
        const used = await countNormalWritingSubmissions(ctx.user.openId, input.university, input.faculty);
        const activeNormalCount = await countActiveNormalWritingSubmissions(ctx.user.openId);
        return {
          used,
          limit: FREE_WRITING_LIMIT,
          remaining: Math.max(0, FREE_WRITING_LIMIT - used),
          isFull: used >= FREE_WRITING_LIMIT,
          activeNormalCount,
          activeNormalLimit: ACTIVE_NORMAL_WRITING_LIMIT,
          activeNormalRemaining: Math.max(0, ACTIVE_NORMAL_WRITING_LIMIT - activeNormalCount),
          activeNormalIsFull: activeNormalCount >= ACTIVE_NORMAL_WRITING_LIMIT,
        };
      }),
    submit: profileRequiredProcedure
      .input(z.object({
        name: z.string().optional(),
        wechat: z.string().optional(),
        phone: z.string().optional(),
        university: z.string().min(1, "志望大学不能为空"),
        faculty: z.string().min(1, "志望专业不能为空"),
        deadline: z.string().optional().default("无需填写截止日期"),
        essayContent: z.string().min(10, "志望理由书内容不能少于10个字"),
        notes: z.string().optional(),
        serviceType: z.enum(["normal", "urgent"]).default("normal"),
        paymentScreenshotUrl: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const normalUsed = await countNormalWritingSubmissions(ctx.user.openId, input.university, input.faculty);
        const activeNormalCount = await countActiveNormalWritingSubmissions(ctx.user.openId);
        const historyCount = await countWritingSubmissions(ctx.user.openId, input.university, input.faculty);
        const isUrgent = input.serviceType === "urgent";
        const deadlineDate = (await getStudentServiceDate(ctx.user.openId, input.university, input.faculty, "deadline")) || input.deadline;
        ensureDateSubmissionAllowed(
          deadlineDate,
          isUrgent ? 3 : 7,
          isUrgent ? "志望理由书加急修改" : "志望理由书普通修改",
          "出愿截止日"
        );
        if (!isUrgent && normalUsed >= FREE_WRITING_LIMIT) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: `该学部（${input.university} · ${input.faculty}）的普通免费修改次数（${FREE_WRITING_LIMIT}次）已用完，如需继续请联系客服或选择加急修改。`,
          });
        }
        if (!isUrgent && activeNormalCount >= ACTIVE_NORMAL_WRITING_LIMIT) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: `当前已有 ${ACTIVE_NORMAL_WRITING_LIMIT} 个普通修改正在处理中，请等待其中一个状态变为“修改完毕”后再提交新的普通修改；加急修改不限次数。`,
          });
        }
        try {
          const displayName = input.name?.trim() || ctx.user.chineseName || ctx.user.name || "未命名学员";
          const contactWechat = input.wechat?.trim() || ctx.user.openId;
          const contactPhone = input.phone?.trim() || "";
          const paymentStatus = isUrgent ? (input.paymentScreenshotUrl ? "pending_review" : "unpaid") : "unpaid";
          const deliveryStatus = isUrgent
            ? (input.paymentScreenshotUrl ? "pending_review" : "pending_payment")
            : "in_progress";
          const id = await insertWritingSubmission({
            name: displayName, wechat: contactWechat, userOpenId: ctx.user.openId, phone: contactPhone,
            university: input.university, faculty: input.faculty,
            serviceType: input.serviceType,
            deadline: input.deadline || "无需填写截止日期", essayContent: input.essayContent,
            notes: input.notes ?? null, isPaid: 0,
            paymentScreenshotUrl: input.paymentScreenshotUrl ?? null,
            paymentStatus, deliveryStatus,
          });
          const serviceLabel = isUrgent ? "加急修改（¥5,000）" : "普通修改（免费）";
          const paymentNote = isUrgent
            ? (input.paymentScreenshotUrl ? `\n缴费截图：已上传，待审批` : `\n缴费截图：未上传`)
            : "";
          await notifyOwner({
            title: `新志望理由书修改申请（${serviceLabel} · ${isUrgent ? "加急" : `普通免费${normalUsed + 1}/${FREE_WRITING_LIMIT}`}）`,
            content: `申请人：${displayName}\n登录账号：${ctx.user.openId}\n微信：${contactWechat}\n手机：${contactPhone || "未填写"}\n志望大学：${input.university}\n志望专业：${input.faculty}\n截止日期：${input.deadline}\n服务类型：${serviceLabel}${paymentNote}\n普通免费修改使用情况：${isUrgent ? `本次为加急修改，普通免费次数仍为 ${normalUsed}/${FREE_WRITING_LIMIT}` : `${normalUsed + 1}/${FREE_WRITING_LIMIT}`}；普通修改进行中：${isUrgent ? `${activeNormalCount}/${ACTIVE_NORMAL_WRITING_LIMIT}（加急不占普通名额）` : `${activeNormalCount + 1}/${ACTIVE_NORMAL_WRITING_LIMIT}`}；该学部历史提交：第 ${historyCount + 1} 次\n备注：${input.notes ?? "无"}\n\n--- 志望理由书内容 ---\n${input.essayContent.slice(0, 500)}${input.essayContent.length > 500 ? "…（已截断）" : ""}`,
          });
          const usedAfter = isUrgent ? normalUsed : normalUsed + 1;
          return { success: true, id, usedAfter, remaining: Math.max(0, FREE_WRITING_LIMIT - usedAfter), paymentStatus, serviceType: input.serviceType };
        } catch (err) {
          if (err instanceof TRPCError) throw err;
          console.error("[writing.submit] error:", err);
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "提交失败，请稍后重试" });
        }
      }),
    uploadPaymentScreenshot: profileRequiredProcedure
      .input(z.object({
        filename: z.string().min(1),
        contentType: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        const ext = input.filename.split(".").pop() ?? "jpg";
        const key = `payment-screenshots/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
        return { key, uploadUrl: `/api/upload-payment?key=${encodeURIComponent(key)}&contentType=${encodeURIComponent(input.contentType)}` };
      }),
  }),

  // ─── 面试辅导预约 ────────────────────────────────────────────────────────────
  interview: router({
    getCount: profileRequiredProcedure
      .input(z.object({
        wechat: z.string().optional(),
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input, ctx }) => {
        const used = await countInterviewBookings(ctx.user.openId, input.university, input.faculty);
        const activeCount = await countActiveInterviewBookings(ctx.user.openId);
        return {
          used,
          limit: FREE_LIMIT,
          remaining: Math.max(0, FREE_LIMIT - used),
          isFull: used >= FREE_LIMIT,
          activeCount,
          activeLimit: ACTIVE_NORMAL_WRITING_LIMIT,
        };
      }),
    book: profileRequiredProcedure
      .input(z.object({
        name: z.string().optional(),
        wechat: z.string().optional(),
        phone: z.string().optional(),
        university: z.string().min(1, "志望大学不能为空"),
        faculty: z.string().min(1, "志望专业不能为空"),
        interviewDate: z.string().optional().default("无需填写面试截止日期"),
        serviceType: z.string().min(1, "服务类型不能为空"),
        interviewMode: z.enum(["online", "offline"]).default("online"),
        availableTimes: z.array(z.string()).min(4, "请填写至少4个可用时间段"),
        scriptContent: z.string().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const used = await countInterviewBookings(ctx.user.openId, input.university, input.faculty);
        const interviewServiceDate = (await getStudentServiceDate(ctx.user.openId, input.university, input.faculty, "interview")) || input.interviewDate;
        ensureDateSubmissionAllowed(interviewServiceDate, 7, "面试稿梳理 / 模拟面试", "面试日期");
        if (used >= FREE_LIMIT) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: `该学部（${input.university} · ${input.faculty}）的免费面试辅导次数（${FREE_LIMIT}次）已用完，如需继续联系客服付费预约。`,
          });
        }
        const displayName = input.name?.trim() || ctx.user.chineseName || ctx.user.name || "未命名学员";
        const contactWechat = input.wechat?.trim() || ctx.user.openId;
        const contactPhone = input.phone?.trim() || "";
        const modeLabel = input.interviewMode === "online" ? "线上（Lark会议）" : "线下";
        const timesStr = input.availableTimes.map((t, i) => `  ${i + 1}. ${t}`).join("\n");
        try {
          const id = await insertInterviewBooking({
            name: displayName, wechat: contactWechat, userOpenId: ctx.user.openId, phone: contactPhone,
            university: input.university, faculty: input.faculty,
            interviewDate: input.interviewDate || "无需填写面试截止日期",
            coachingDate: input.availableTimes[0] ?? "",
            serviceType: input.serviceType,
            interviewMode: input.interviewMode,
            availableTimes: JSON.stringify(input.availableTimes),
            scriptContent: input.scriptContent ?? null,
            notes: input.notes ?? null, isPaid: 0,
          });
          await notifyOwner({
            title: `新面试辅导预约（第${used + 1}次）`,
            content: `申请人：${displayName}\n登录账号：${ctx.user.openId}\n微信：${contactWechat}\n手机：${contactPhone || "未填写"}\n志望大学：${input.university}\n志望专业：${input.faculty}\n面试日期：${input.interviewDate}\n辅导方式：${modeLabel}\n服务类型：${input.serviceType}\n本次为该学部第 ${used + 1}/${FREE_LIMIT} 次免费辅导\n\n可用时间段：\n${timesStr}\n\n备注：${input.notes ?? "无"}`,
          });
          return { success: true, id, usedAfter: used + 1, remaining: FREE_LIMIT - used - 1 };
        } catch (err) {
          if (err instanceof TRPCError) throw err;
          console.error("[interview.book] error:", err);
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "预约失败，请稍后重试" });
        }
      }),
  }),

  // ─── 学员进度 ────────────────────────────────────────────────────────────────
  student: router({
    bindSchool: profileRequiredProcedure
      .input(z.object({
        wechat: z.string().optional(),
        name: z.string().optional(),
        university: z.string().min(1),
        faculty: z.string().min(1),
        notes: z.string().optional(),
        manualDeadlineDate: z.string().optional(),
        manualInterviewDate: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const contactWechat = input.wechat?.trim() || ctx.user.openId;
        const displayName = input.name?.trim() || ctx.user.chineseName || ctx.user.name || "未命名学员";
        const id = await bindStudentSchool({
          wechat: contactWechat,
          userOpenId: ctx.user.openId,
          name: displayName,
          university: input.university,
          faculty: input.faculty,
          notes: input.notes ?? null,
          manualDeadlineDate: input.manualDeadlineDate || null,
          manualInterviewDate: input.manualInterviewDate || null,
        });
        return { success: true, id };
      }),
    listSchools: profileRequiredProcedure
      .input(z.object({}).optional())
      .query(async ({ ctx }) => {
        return await listStudentSchools(ctx.user.openId);
      }),
    removeSchool: profileRequiredProcedure
      .input(z.object({ id: z.number().int().min(1) }))
      .mutation(async ({ input, ctx }) => {
        await removeStudentSchool(input.id, ctx.user.openId);
        return { success: true };
      }),
    myBookings: profileRequiredProcedure
      .input(z.object({}).optional())
      .query(async ({ ctx }) => {
        const interviewRows = await getMyBookings(ctx.user.openId);
        const writingRows = await getMyWritingSubmissions(ctx.user.openId);
        return {
          interviews: interviewRows.map(r => ({
            ...r,
            availableTimes: r.availableTimes ? (() => { try { return JSON.parse(r.availableTimes!); } catch { return []; } })() : [],
          })),
          writings: writingRows,
        };
      }),
    writingProgress: profileRequiredProcedure
      .input(z.object({
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input, ctx }) => {
        return await getStudentWritingProgress(ctx.user.openId, input.university, input.faculty);
      }),
    interviewProgress: profileRequiredProcedure
      .input(z.object({
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input, ctx }) => {
        return await getStudentInterviewProgress(ctx.user.openId, input.university, input.faculty);
      }),
    checklistProgress: profileRequiredProcedure
      .input(z.object({
        university: z.string().min(1),
        faculty: z.string().min(1),
      }))
      .query(async ({ input, ctx }) => {
        const rows = await getChecklistProgress(ctx.user.openId, input.university, input.faculty);
        const checkedItems = rows.filter(r => r.checked === 1).map(r => r.itemKey);
        return { checkedItems };
      }),
    toggleChecklist: profileRequiredProcedure
      .input(z.object({
        university: z.string().min(1),
        faculty: z.string().min(1),
        itemKey: z.string().min(1),
        checked: z.boolean(),
      }))
      .mutation(async ({ input, ctx }) => {
        await toggleChecklistItem(ctx.user.openId, ctx.user.openId, input.university, input.faculty, input.itemKey, input.checked);
        return { success: true };
      }),
    toggleReminder: profileRequiredProcedure
      .input(z.object({
        id: z.number().int().min(1),
        university: z.string().min(1),
        faculty: z.string().min(1),
        enabled: z.boolean(),
        origin: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const school = await getSchoolById(input.id);
        if (!school || school.userOpenId !== ctx.user.openId) {
          throw new TRPCError({ code: "NOT_FOUND", message: "学校记录不存在" });
        }
        if (input.enabled) {
          const result = await createHeartbeatJob({
            name: `reminder-${input.id}`,
            cron: "0 0 1 * * *",
            path: "/api/scheduled/school-reminder",
            payload: {
              type: "school_reminder",
              schoolId: input.id,
              userOpenId: ctx.user.openId,
              wechat: school.wechat,
              university: input.university,
              faculty: input.faculty,
            },
          }, "");
          await setSchoolReminder(input.id, ctx.user.openId, true, result.taskUid);
        } else {
          if (school.reminderTaskUid) {
            await deleteHeartbeatJob(school.reminderTaskUid, "");
          }
          await setSchoolReminder(input.id, ctx.user.openId, false, null);
        }
        return { success: true, enabled: input.enabled };
      }),
  }),

  // ─── EJU 学习进度 ───────────────────────────────────────────────────────────
  ejuProgress: router({
    get: profileRequiredProcedure.query(async ({ ctx }) => {
      return await getEjuScores(ctx.user.openId);
    }),
    save: profileRequiredProcedure
      .input(z.object({
        subject: subjectEnum,
        jpTarget: z.number().int().min(0).max(450).nullable().optional(),
        jpScore: z.number().int().min(0).max(450).nullable().optional(),
        socialTarget: z.number().int().min(0).max(200).nullable().optional(),
        socialScore: z.number().int().min(0).max(200).nullable().optional(),
        math1Target: z.number().int().min(0).max(200).nullable().optional(),
        math1Score: z.number().int().min(0).max(200).nullable().optional(),
        scienceSubject1: z.enum(["physics", "chemistry", "biology"]).nullable().optional(),
        scienceSubject2: z.enum(["physics", "chemistry", "biology"]).nullable().optional(),
        science1Target: z.number().int().min(0).max(100).nullable().optional(),
        science1Score: z.number().int().min(0).max(100).nullable().optional(),
        science2Target: z.number().int().min(0).max(100).nullable().optional(),
        science2Score: z.number().int().min(0).max(100).nullable().optional(),
        math2Target: z.number().int().min(0).max(200).nullable().optional(),
        math2Score: z.number().int().min(0).max(200).nullable().optional(),
        englishType: z.string().nullable().optional(),
        englishTarget: z.number().int().min(0).max(120).nullable().optional(),
        englishScore: z.number().int().min(0).max(120).nullable().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const result = await upsertEjuScores({
          userOpenId: ctx.user.openId,
          ...input,
        });
        return { success: true, data: result };
      }),
  }),

  // ─── 报考计划 ────────────────────────────────────────────────────────────────
  applicationPlan: router({
    list: profileRequiredProcedure.query(async ({ ctx }) => {
      return await listApplicationPlans(ctx.user.openId);
    }),
    add: profileRequiredProcedure
      .input(z.object({
        university: z.string().min(1),
        faculty: z.string().min(1),
        dept: z.string().optional(),
        tier: z.enum(["reach", "match", "safety"]),
        source: z.enum(["ai_recommend", "manual"]).default("manual"),
        hasMotivationLetter: z.number().int().min(0).max(1).default(0),
        hasInterview: z.number().int().min(0).max(1).default(0),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const count = await countApplicationPlans(ctx.user.openId);
        if (count >= 10) {
          throw new TRPCError({ code: "FORBIDDEN", message: "报考计划最多选择10所院校" });
        }
        const id = await addApplicationPlan({
          userOpenId: ctx.user.openId,
          ...input,
          dept: input.dept ?? null,
          notes: input.notes ?? null,
        });
        return { success: true, id, totalAfter: count + 1 };
      }),
    remove: profileRequiredProcedure
      .input(z.object({ id: z.number().int().min(1) }))
      .mutation(async ({ input, ctx }) => {
        await removeApplicationPlan(input.id, ctx.user.openId);
        return { success: true };
      }),
    updateManualDates: profileRequiredProcedure
      .input(z.object({
        id: z.number().int().min(1),
        manualDeadlineDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
        manualInterviewDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        const plan = await updateApplicationPlanManualDates(input.id, ctx.user.openId, {
          manualDeadlineDate: input.manualDeadlineDate ?? null,
          manualInterviewDate: input.manualInterviewDate ?? null,
        });
        if (!plan) {
          throw new TRPCError({ code: "NOT_FOUND", message: "未找到对应的报考计划" });
        }
        return { success: true, plan };
      }),
    aiRecommend: profileRequiredProcedure
      .input(z.object({
        subject: subjectEnum,
        jpScore: z.number().int().min(0).max(450).optional(),
        socialScore: z.number().int().min(0).max(200).optional(),
        math1Score: z.number().int().min(0).max(200).optional(),
        science1Score: z.number().int().min(0).max(100).optional(),
        science2Score: z.number().int().min(0).max(100).optional(),
        math2Score: z.number().int().min(0).max(200).optional(),
        englishScore: z.number().int().min(0).max(120).optional(),
        scoreBasis: z.enum(["actual", "target"]).optional(),
        scienceSubject1: z.string().optional(),
        scienceSubject2: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const ruleRecommendations = buildScoreBasedAiRecommendations(input);
        if (ruleRecommendations.length > 0) {
          return { success: true, recommendations: ruleRecommendations };
        }

        // 构建 AI 推荐 prompt
        const scoreBasisLabel = input.scoreBasis === "target" ? "目标分数" : "实际得分";
        const scoreInfo = input.subject === "liberal_arts"
          ? `文科生，EJU日语${input.jpScore ?? "未知"}分(满分450)，文综${input.socialScore ?? "未知"}分(满分200)，数学1 ${input.math1Score ?? "未知"}分(满分200)${input.englishScore ? `，英语${input.englishScore}分` : ""}`
          : `理科生，EJU日语${input.jpScore ?? "未知"}分(满分450)，理综(${input.scienceSubject1 ?? "?"}+${input.scienceSubject2 ?? "?"}) ${(input.science1Score ?? 0) + (input.science2Score ?? 0)}分(满分200)，数学2 ${input.math2Score ?? "未知"}分(满分200)${input.englishScore ? `，英语${input.englishScore}分` : ""}`;

        const systemPrompt = `你是日本留学升学顾问AI。根据学员的EJU成绩，从日本大学院校库中推荐10所院校（含具体学部/学科），要求：
1. 冲刺校(reach)：3-4所，往年合格最低分高于学员当前成绩10-20%的院校
2. 匹配校(match)：3-4所，往年合格最低分与学员成绩接近的院校
3. 保底校(safety)：2-3所，往年合格最低分低于学员当前成绩的院校

推荐时考虑：往年合格分数线(scoreMin)、报录比(stats中的rate)、院校层次(tier)。

请严格按JSON数组格式返回，每个元素包含：
{"university": "大学名", "faculty": "学部名", "dept": "学科名", "tier": "reach|match|safety", "reason": "推荐理由(50字内)", "hasMotivationLetter": 0或1, "hasInterview": 0或1}

只返回JSON数组，不要其他文字。`;

        try {
          const result = await invokeLLM({
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: `推荐口径：${scoreBasisLabel}。学员成绩：${scoreInfo}\n\n请推荐10所院校。` },
            ],
            responseFormat: { type: "json_object" },
          });
          const content = result.choices?.[0]?.message?.content;
          const text = typeof content === "string" ? content : Array.isArray(content) ? content.map(c => "text" in c ? c.text : "").join("") : "";
          // 尝试解析 JSON
          let recommendations: Array<{
            university: string; faculty: string; dept?: string;
            tier: "reach" | "match" | "safety"; reason: string;
            hasMotivationLetter?: number; hasInterview?: number;
          }> = [];
          try {
            const parsed = JSON.parse(text);
            recommendations = Array.isArray(parsed) ? parsed : (parsed.recommendations || parsed.schools || []);
          } catch {
            // 尝试从文本中提取 JSON 数组
            const match = text.match(/\[\s*\{[\s\S]*\}\s*\]/);
            if (match) recommendations = JSON.parse(match[0]);
          }
          return { success: true, recommendations: recommendations.slice(0, 10) };
        } catch (err) {
          console.error("[AI Recommend] error:", err);
          if (ENV.demoAuthEnabled) {
            return { success: true, recommendations: buildScoreBasedAiRecommendations(input) };
          }
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "AI推荐服务暂时不可用，请稍后重试" });
        }
      }),
  }),

  // ─── 管理员账号密码登录 ──────────────────────────────────────────────────────
  adminAuth: router({
    login: publicProcedure
      .input(z.object({
        username: z.string().min(1),
        password: z.string().min(1),
      }))
      .mutation(async ({ input, ctx }) => {
        // demo模式下支持默认管理员账号 admin/demo123
        if (ENV.demoAuthEnabled && input.username === "admin" && input.password === "demo123") {
          const token = await signAdminToken(9999, "admin");
          const cookieOpts = getSessionCookieOptions(ctx.req);
          ctx.res.cookie(ADMIN_COOKIE_NAME, token, { ...cookieOpts, maxAge: ONE_YEAR_MS });
          return { success: true, displayName: "演示管理员" };
        }
        const account = await getAdminByUsername(input.username);
        if (!account) throw new TRPCError({ code: "UNAUTHORIZED", message: "用户名或密码错误" });
        const valid = await bcrypt.compare(input.password, account.passwordHash);
        if (!valid) throw new TRPCError({ code: "UNAUTHORIZED", message: "用户名或密码错误" });
        await updateAdminLastLogin(account.id);
        const token = await signAdminToken(account.id, account.username);
        const cookieOpts = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(ADMIN_COOKIE_NAME, token, { ...cookieOpts, maxAge: ONE_YEAR_MS });
        return { success: true, displayName: account.displayName ?? account.username };
      }),
    me: publicProcedure.query(async ({ ctx }) => {
      const cookieHeader = ctx.req.headers.cookie ?? "";
      const cookies = Object.fromEntries(
        cookieHeader.split(";").map(c => { const [k, ...v] = c.trim().split("="); return [k, v.join("=")]; })
      );
      const token = cookies[ADMIN_COOKIE_NAME];
      const admin = await verifyAdminToken(token);
      if (!admin) return null;
      // demo模式下支持默认管理员
      if (ENV.demoAuthEnabled && admin.adminId === 9999 && admin.username === "admin") {
        return { adminId: 9999, username: "admin", displayName: "演示管理员" };
      }
      const account = await getAdminByUsername(admin.username);
      if (!account) return null;
      return { adminId: account.id, username: account.username, displayName: account.displayName };
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOpts = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(ADMIN_COOKIE_NAME, { ...cookieOpts, maxAge: -1 });
      return { success: true };
    }),
    syncFromLark: publicProcedure
      .mutation(async ({ ctx }) => {
        await requireAdminSession(ctx);
        const { syncAllFromLark } = await import("./larkSync");
        return await syncAllFromLark();
      }),

    // ─── 自动定时同步配置接口 ────────────────────────────────────────────────────────────────

    /** 获取当前自动同步配置 */
    getLarkAutoSyncConfig: publicProcedure
      .query(async ({ ctx }) => {
        await requireAdminSession(ctx);
        const config = await getLarkSyncConfig();
        return {
          enabled: (config?.enabled ?? 0) === 1,
          cronExpression: config?.cronExpression ?? "0 */30 * * * *",
          cronTaskUid: config?.cronTaskUid ?? null,
          lastAutoSyncedAt: config?.lastAutoSyncedAt?.toISOString() ?? null,
          lastSyncResult: config?.lastSyncResult ?? null,
        };
      }),

    // 启用或更新自动同步（创建 / 更新 Heartbeat 定时任务）
    enableLarkAutoSync: publicProcedure
      .input(z.object({
        // 6-field cron 表达式，例如 "0 */5 * * * *" 表示每5分钟
        cronExpression: z.string().min(5),
      }))
      .mutation(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        const existing = await getLarkSyncConfig();
        if (existing?.cronTaskUid) {
          // 已有任务：更新 cron 表达式并确保启用
          await updateHeartbeatJob(existing.cronTaskUid, {
            cron: input.cronExpression,
            enable: true,
          }, "");
          await upsertLarkSyncConfig({
            cronExpression: input.cronExpression,
            enabled: 1,
          });
          return { success: true, action: "updated" as const };
        } else {
          // 新建任务
          const result = await createHeartbeatJob({
            name: "lark-auto-sync",
            cron: input.cronExpression,
            path: "/api/scheduled/lark-sync",
            method: "POST",
            description: "Lark 多维表格自动同步",
          }, "");
          await upsertLarkSyncConfig({
            cronTaskUid: result.taskUid,
            cronExpression: input.cronExpression,
            enabled: 1,
          });
          return { success: true, action: "created" as const, taskUid: result.taskUid };
        }
      }),

    /** 暂停自动同步 */
    disableLarkAutoSync: publicProcedure
      .mutation(async ({ ctx }) => {
        await requireAdminSession(ctx);
        const existing = await getLarkSyncConfig();
        if (existing?.cronTaskUid) {
          await updateHeartbeatJob(existing.cronTaskUid, { enable: false }, "");
        }
        await upsertLarkSyncConfig({ enabled: 0 });
        return { success: true };
      }),

    listStudents: publicProcedure
      .input(z.object({ keyword: z.string().optional() }))
      .query(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        return await listAllStudents(input.keyword);
      }),
    getStudentSchools: publicProcedure
      .input(z.object({ wechat: z.string().min(1) }))
      .query(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        return await listStudentSchools(input.wechat);
      }),
    getStudentWritingProgress: publicProcedure
      .input(z.object({ wechat: z.string().min(1), university: z.string().min(1), faculty: z.string().min(1) }))
      .query(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        return await getStudentWritingProgress(input.wechat, input.university, input.faculty);
      }),
    getStudentInterviewProgress: publicProcedure
      .input(z.object({ wechat: z.string().min(1), university: z.string().min(1), faculty: z.string().min(1) }))
      .query(async ({ input, ctx }) => {
        await requireAdminSession(ctx);
        return await getStudentInterviewProgress(input.wechat, input.university, input.faculty);
      }),
  }),

  // ─── 管理员后台（基于 Manus OAuth role） ─────────────────────────────────────
  admin: router({

    syncFromLark: adminProcedure
      .mutation(async () => {
        const { syncAllFromLark } = await import("./larkSync");
        return await syncAllFromLark();
      }),
    listWritingSubmissions: adminProcedure
      .input(z.object({
        page: z.number().int().min(1).default(1),
        pageSize: z.number().int().min(1).max(100).default(20),
        university: z.string().optional(),
        faculty: z.string().optional(),
        status: statusEnum.optional(),
        keyword: z.string().optional(),
      }))
      .query(async ({ input }) => {
        return await listWritingSubmissions(input);
      }),
    listInterviewBookings: adminProcedure
      .input(z.object({
        page: z.number().int().min(1).default(1),
        pageSize: z.number().int().min(1).max(100).default(20),
        university: z.string().optional(),
        faculty: z.string().optional(),
        status: statusEnum.optional(),
        serviceType: z.string().optional(),
        keyword: z.string().optional(),
      }))
      .query(async ({ input }) => {
        return await listInterviewBookings(input);
      }),
    updateWritingSubmission: adminProcedure
      .input(z.object({
        id: z.number().int().min(1),
        status: statusEnum.optional(),
        adminNotes: z.string().optional(),
        isPaid: z.number().int().min(0).max(1).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateWritingSubmission(id, data);
        return { success: true };
      }),
    approvePayment: adminProcedure
      .input(z.object({
        id: z.number().int().min(1),
        action: z.enum(["approve", "reject"]),
        adminNotes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { getWritingSubmissionById } = await import("./db");
        const submission = await getWritingSubmissionById(input.id);
        if (!submission) throw new TRPCError({ code: "NOT_FOUND", message: "申请不存在" });
        const newPaymentStatus = input.action === "approve" ? "approved" : "rejected";
        const newStatus = input.action === "approve" ? "reviewing" : submission.status;
        await updateWritingSubmission(input.id, {
          paymentStatus: newPaymentStatus,
          status: newStatus,
          isPaid: input.action === "approve" ? 1 : 0,
          adminNotes: input.adminNotes ?? submission.adminNotes ?? undefined,
        });
        if (input.action === "approve") {
          await notifyOwner({
            title: `加急修改已受付 — ${submission.name}（${submission.university} · ${submission.faculty}）`,
            content: `学员 ${submission.name}（微信：${submission.wechat}）的加急志望理由书修改缴费已审批通过。\n\n请在 3 个工作日内完成修改并通过微信反馈给学员。\n\n志望大学：${submission.university}\n志望专业：${submission.faculty}\n出愿截止：${submission.deadline}`,
          });
        }
        return { success: true, paymentStatus: newPaymentStatus };
      }),
    updateDeliveryStatus: adminProcedure
      .input(z.object({
        id: z.number().int().min(1),
        deliveryStatus: z.enum(["pending_payment", "pending_review", "approved", "in_progress", "delivered"]),
      }))
      .mutation(async ({ input }) => {
        const { getWritingSubmissionById } = await import("./db");
        const submission = await getWritingSubmissionById(input.id);
        if (!submission) throw new TRPCError({ code: "NOT_FOUND", message: "申请不存在" });
        await updateWritingSubmission(input.id, { deliveryStatus: input.deliveryStatus });
        if (input.deliveryStatus === "delivered") {
          const { notifyOwner } = await import("./_core/notification");
          await notifyOwner({
            title: `志望理由书已交付 — ${submission.name}（${submission.university} · ${submission.faculty}）`,
            content: `您的志望理由书修改已完成并交付。\n\n志望大学：${submission.university}\n志望专业：${submission.faculty}\n\n请查收微信消息或登录平台查看详情。`,
          });
        }
        return { success: true, deliveryStatus: input.deliveryStatus };
      }),
    updateInterviewBooking: adminProcedure
      .input(z.object({
        id: z.number().int().min(1),
        status: statusEnum.optional(),
        adminNotes: z.string().optional(),
        isPaid: z.number().int().min(0).max(1).optional(),
        larkMeetingUrl: z.string().url().optional().or(z.literal("")).transform(v => v === "" ? null : v),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateInterviewBooking(id, data);
        return { success: true };
      }),
    listStudents: adminProcedure
      .input(z.object({ keyword: z.string().optional() }))
      .query(async ({ input }) => {
        return await listAllStudents(input.keyword);
      }),
    getStudentSchools: adminProcedure
      .input(z.object({ wechat: z.string().min(1) }))
      .query(async ({ input }) => {
        return await listStudentSchools(input.wechat);
      }),
    getStudentWritingProgress: adminProcedure
      .input(z.object({ wechat: z.string().min(1), university: z.string().min(1), faculty: z.string().min(1) }))
      .query(async ({ input }) => {
        return await getStudentWritingProgress(input.wechat, input.university, input.faculty);
      }),
    getStudentInterviewProgress: adminProcedure
      .input(z.object({ wechat: z.string().min(1), university: z.string().min(1), faculty: z.string().min(1) }))
      .query(async ({ input }) => {
        return await getStudentInterviewProgress(input.wechat, input.university, input.faculty);
      }),
  }),
});

export type AppRouter = typeof appRouter;
