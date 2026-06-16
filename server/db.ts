import { eq, and, desc, sql, like, or } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser, InsertWritingSubmission, InsertInterviewBooking, InsertStudentSchool,
  InsertEjuScore, InsertApplicationPlan,
  users, writingSubmissions, interviewBookings, studentSchools, checklistProgress,
  adminAccounts, ejuScores, applicationPlans,
  WritingSubmission, InterviewBooking, StudentSchool, ChecklistProgress, AdminAccount,
  InsertLarkUniversity, InsertLarkAdmissionSchedule, larkUniversities, larkAdmissionSchedules, LarkUniversity, LarkAdmissionSchedule,
  larkSyncConfig, LarkSyncConfig,
  EjuScore, ApplicationPlan,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;
let nextInMemoryEjuScoreId = 1;
let nextInMemoryApplicationPlanId = 1;
let nextInMemoryWritingSubmissionId = 1;
let nextInMemoryInterviewBookingId = 1;
let nextInMemoryStudentSchoolId = 1;
let nextInMemoryChecklistProgressId = 1;
const inMemoryEjuScores = new Map<string, EjuScore>();
const inMemoryApplicationPlans: ApplicationPlan[] = [];
const inMemoryWritingSubmissions: WritingSubmission[] = [];
const inMemoryInterviewBookings: InterviewBooking[] = [];
const inMemoryStudentSchools: StudentSchool[] = [];
const inMemoryChecklistProgress: ChecklistProgress[] = [];

function nullableNumber(value: number | null | undefined): number | null {
  return value ?? null;
}

function nullableText<T extends string>(value: T | null | undefined): T | null {
  return value ?? null;
}

function toInMemoryEjuScore(data: InsertEjuScore, existing?: EjuScore): EjuScore {
  const now = new Date();
  return {
    id: existing?.id ?? nextInMemoryEjuScoreId++,
    userOpenId: data.userOpenId,
    subject: data.subject,
    jpTarget: nullableNumber(data.jpTarget),
    jpScore: nullableNumber(data.jpScore),
    socialTarget: nullableNumber(data.socialTarget),
    socialScore: nullableNumber(data.socialScore),
    math1Target: nullableNumber(data.math1Target),
    math1Score: nullableNumber(data.math1Score),
    scienceSubject1: nullableText(data.scienceSubject1),
    scienceSubject2: nullableText(data.scienceSubject2),
    science1Target: nullableNumber(data.science1Target),
    science1Score: nullableNumber(data.science1Score),
    science2Target: nullableNumber(data.science2Target),
    science2Score: nullableNumber(data.science2Score),
    math2Target: nullableNumber(data.math2Target),
    math2Score: nullableNumber(data.math2Score),
    englishType: nullableText(data.englishType),
    englishTarget: nullableNumber(data.englishTarget),
    englishScore: nullableNumber(data.englishScore),
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ─── User ─────────────────────────────────────────────────────────────────────
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot upsert user: database not available"); return; }
  try {
    const values: InsertUser = { openId: user.openId };
    const updateSet: Record<string, unknown> = {};
    const assignNullable = <K extends keyof InsertUser>(field: K) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      (values as Record<string, unknown>)[field as string] = normalized;
      updateSet[field as string] = normalized;
    };
    const assignDefined = <K extends keyof InsertUser>(field: K) => {
      const value = user[field];
      if (value === undefined) return;
      (values as Record<string, unknown>)[field as string] = value;
      updateSet[field as string] = value;
    };
    ["name", "email", "loginMethod", "chineseName", "subject", "profileCompletedAt", "crmCheckedAt"].forEach((field) =>
      assignNullable(field as keyof InsertUser)
    );
    ["profileCompleted", "crmVerified"].forEach((field) => assignDefined(field as keyof InsertUser));
    if (user.lastSignedIn !== undefined) { values.lastSignedIn = user.lastSignedIn; updateSet.lastSignedIn = user.lastSignedIn; }
    if (user.role !== undefined) { values.role = user.role; updateSet.role = user.role; }
    else if (user.openId === ENV.ownerOpenId) { values.role = "admin"; updateSet.role = "admin"; }
    if (!values.lastSignedIn) values.lastSignedIn = new Date();
    if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();
    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot get user: database not available"); return undefined; }
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function updateUserStudentProfile(
  openId: string,
  data: {
    chineseName: string;
    subject: "liberal_arts" | "science";
    profileCompleted?: number;
    crmVerified?: number;
    profileCompletedAt?: Date;
    crmCheckedAt?: Date;
  }
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(users)
    .set({
      chineseName: data.chineseName,
      subject: data.subject,
      profileCompleted: data.profileCompleted ?? 1,
      crmVerified: data.crmVerified ?? 1,
      profileCompletedAt: data.profileCompletedAt ?? new Date(),
      crmCheckedAt: data.crmCheckedAt ?? new Date(),
    })
    .where(eq(users.openId, openId));
  return await getUserByOpenId(openId);
}

// ─── EJU Scores (学习进度) ────────────────────────────────────────────────────
export async function getEjuScores(userOpenId: string): Promise<EjuScore | null> {
  const db = await getDb();
  if (!db) return inMemoryEjuScores.get(userOpenId) ?? null;
  const rows = await db.select().from(ejuScores).where(eq(ejuScores.userOpenId, userOpenId)).limit(1);
  return rows[0] ?? null;
}

export async function upsertEjuScores(data: InsertEjuScore): Promise<EjuScore | null> {
  const db = await getDb();
  if (!db) {
    const score = toInMemoryEjuScore(data, inMemoryEjuScores.get(data.userOpenId));
    inMemoryEjuScores.set(data.userOpenId, score);
    return score;
  }
  const { userOpenId, ...rest } = data;
  await db.insert(ejuScores)
    .values(data)
    .onDuplicateKeyUpdate({ set: rest });
  return await getEjuScores(userOpenId);
}

// ─── Application Plans (报考计划) ─────────────────────────────────────────────
export async function listApplicationPlans(userOpenId: string): Promise<ApplicationPlan[]> {
  const db = await getDb();
  if (!db) {
    return inMemoryApplicationPlans
      .filter((item) => item.userOpenId === userOpenId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  return db.select().from(applicationPlans)
    .where(eq(applicationPlans.userOpenId, userOpenId))
    .orderBy(desc(applicationPlans.createdAt));
}

export async function countApplicationPlans(userOpenId: string): Promise<number> {
  const db = await getDb();
  if (!db) return inMemoryApplicationPlans.filter((item) => item.userOpenId === userOpenId).length;
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(applicationPlans)
    .where(eq(applicationPlans.userOpenId, userOpenId));
  return Number(rows[0]?.count ?? 0);
}

export async function addApplicationPlan(data: InsertApplicationPlan): Promise<number> {
  const db = await getDb();
  if (!db) {
    const existing = inMemoryApplicationPlans.find((item) =>
      item.userOpenId === data.userOpenId && item.university === data.university && item.faculty === data.faculty
    );
    if (existing) return existing.id;
    const plan: ApplicationPlan = {
      id: nextInMemoryApplicationPlanId++,
      userOpenId: data.userOpenId,
      university: data.university,
      faculty: data.faculty,
      dept: data.dept ?? null,
      tier: data.tier,
      source: data.source ?? "manual",
      hasMotivationLetter: data.hasMotivationLetter ?? 0,
      hasInterview: data.hasInterview ?? 0,
      manualDeadlineDate: data.manualDeadlineDate ?? null,
      manualInterviewDate: data.manualInterviewDate ?? null,
      notes: data.notes ?? null,
      createdAt: new Date(),
    };
    inMemoryApplicationPlans.push(plan);
    return plan.id;
  }
  const result = await db.insert(applicationPlans).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function removeApplicationPlan(id: number, userOpenId: string): Promise<void> {
  const db = await getDb();
  if (!db) {
    const index = inMemoryApplicationPlans.findIndex((item) => item.id === id && item.userOpenId === userOpenId);
    if (index >= 0) inMemoryApplicationPlans.splice(index, 1);
    return;
  }
  await db.delete(applicationPlans).where(
    and(eq(applicationPlans.id, id), eq(applicationPlans.userOpenId, userOpenId))
  );
}

export async function getApplicationPlanById(id: number): Promise<ApplicationPlan | null> {
  const db = await getDb();
  if (!db) return inMemoryApplicationPlans.find((item) => item.id === id) ?? null;
  const rows = await db.select().from(applicationPlans).where(eq(applicationPlans.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function updateApplicationPlanManualDates(
  id: number,
  userOpenId: string,
  dates: { manualDeadlineDate?: string | null; manualInterviewDate?: string | null }
): Promise<ApplicationPlan | null> {
  const db = await getDb();
  const normalized = {
    manualDeadlineDate: dates.manualDeadlineDate || null,
    manualInterviewDate: dates.manualInterviewDate || null,
  };
  if (!db) {
    const plan = inMemoryApplicationPlans.find((item) => item.id === id && item.userOpenId === userOpenId);
    if (!plan) return null;
    plan.manualDeadlineDate = normalized.manualDeadlineDate;
    plan.manualInterviewDate = normalized.manualInterviewDate;
    return plan;
  }
  await db.update(applicationPlans)
    .set(normalized)
    .where(and(eq(applicationPlans.id, id), eq(applicationPlans.userOpenId, userOpenId)));
  const rows = await db.select().from(applicationPlans)
    .where(and(eq(applicationPlans.id, id), eq(applicationPlans.userOpenId, userOpenId)))
    .limit(1);
  return rows[0] ?? null;
}

// ─── Writing Submissions ──────────────────────────────────────────────────────
export async function getWritingSubmissionById(id: number): Promise<WritingSubmission | null> {
  const db = await getDb();
  if (!db) return inMemoryWritingSubmissions.find((item) => item.id === id) ?? null;
  const rows = await db.select().from(writingSubmissions).where(eq(writingSubmissions.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function insertWritingSubmission(data: InsertWritingSubmission): Promise<number> {
  const db = await getDb();
  if (!db) {
    const now = new Date();
    const id = nextInMemoryWritingSubmissionId++;
    const submission: WritingSubmission = {
      id,
      name: data.name,
      wechat: data.wechat,
      userOpenId: data.userOpenId ?? null,
      phone: data.phone,
      university: data.university,
      faculty: data.faculty,
      serviceType: data.serviceType ?? "normal",
      deadline: data.deadline,
      essayContent: data.essayContent,
      notes: data.notes ?? null,
      isPaid: data.isPaid ?? 0,
      paymentScreenshotUrl: data.paymentScreenshotUrl ?? null,
      paymentStatus: data.paymentStatus ?? "unpaid",
      deliveryStatus: data.deliveryStatus ?? "in_progress",
      status: data.status ?? "pending",
      adminNotes: data.adminNotes ?? null,
      createdAt: now,
    };
    inMemoryWritingSubmissions.push(submission);
    return id;
  }
  const result = await db.insert(writingSubmissions).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function countWritingSubmissions(userOpenId: string, university: string, faculty: string): Promise<number> {
  const db = await getDb();
  if (!db) {
    return inMemoryWritingSubmissions.filter((item) =>
      item.userOpenId === userOpenId && item.university === university && item.faculty === faculty
    ).length;
  }
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(writingSubmissions)
    .where(and(
      eq(writingSubmissions.userOpenId, userOpenId),
      eq(writingSubmissions.university, university),
      eq(writingSubmissions.faculty, faculty)
    ));
  return Number(rows[0]?.count ?? 0);
}

export async function countNormalWritingSubmissions(userOpenId: string, university: string, faculty: string): Promise<number> {
  const db = await getDb();
  if (!db) {
    return inMemoryWritingSubmissions.filter((item) =>
      item.userOpenId === userOpenId &&
      item.university === university &&
      item.faculty === faculty &&
      (item.serviceType ?? "normal") === "normal"
    ).length;
  }
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(writingSubmissions)
    .where(and(
      eq(writingSubmissions.userOpenId, userOpenId),
      eq(writingSubmissions.university, university),
      eq(writingSubmissions.faculty, faculty),
      eq(writingSubmissions.serviceType, "normal")
    ));
  return Number(rows[0]?.count ?? 0);
}

export async function countActiveWritingSubmissions(userOpenId: string): Promise<number> {
  const db = await getDb();
  if (!db) {
    return inMemoryWritingSubmissions.filter((item) =>
      item.userOpenId === userOpenId && item.status !== "done" && item.deliveryStatus !== "delivered"
    ).length;
  }
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(writingSubmissions)
    .where(and(
      eq(writingSubmissions.userOpenId, userOpenId),
      sql`${writingSubmissions.status} <> 'done'`,
      sql`${writingSubmissions.deliveryStatus} <> 'delivered'`
    ));
  return Number(rows[0]?.count ?? 0);
}

export async function countActiveNormalWritingSubmissions(userOpenId: string): Promise<number> {
  const db = await getDb();
  if (!db) {
    return inMemoryWritingSubmissions.filter((item) =>
      item.userOpenId === userOpenId &&
      (item.serviceType ?? "normal") === "normal" &&
      item.status !== "done" &&
      item.deliveryStatus !== "delivered"
    ).length;
  }
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(writingSubmissions)
    .where(and(
      eq(writingSubmissions.userOpenId, userOpenId),
      eq(writingSubmissions.serviceType, "normal"),
      sql`${writingSubmissions.status} <> 'done'`,
      sql`${writingSubmissions.deliveryStatus} <> 'delivered'`
    ));
  return Number(rows[0]?.count ?? 0);
}

export async function listWritingSubmissions(filters: {
  page: number; pageSize: number;
  university?: string; faculty?: string;
  status?: "pending" | "reviewing" | "done";
  keyword?: string;
}): Promise<{ rows: WritingSubmission[]; total: number }> {
  const db = await getDb();
  if (!db) {
    const keyword = filters.keyword?.toLowerCase();
    const filtered = inMemoryWritingSubmissions
      .filter((item) => !filters.university || item.university === filters.university)
      .filter((item) => !filters.faculty || item.faculty === filters.faculty)
      .filter((item) => !filters.status || item.status === filters.status)
      .filter((item) => !keyword || [item.name, item.wechat, item.university, item.faculty].some((value) => value.toLowerCase().includes(keyword)))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    const start = (filters.page - 1) * filters.pageSize;
    return { rows: filtered.slice(start, start + filters.pageSize), total: filtered.length };
  }
  const conditions = [];
  if (filters.university) conditions.push(eq(writingSubmissions.university, filters.university));
  if (filters.faculty) conditions.push(eq(writingSubmissions.faculty, filters.faculty));
  if (filters.status) conditions.push(eq(writingSubmissions.status, filters.status));
  if (filters.keyword) {
    const kw = `%${filters.keyword}%`;
    conditions.push(or(
      like(writingSubmissions.name, kw),
      like(writingSubmissions.wechat, kw),
      like(writingSubmissions.university, kw),
    )!);
  }
  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const [rows, countRows] = await Promise.all([
    db.select().from(writingSubmissions)
      .where(where)
      .orderBy(desc(writingSubmissions.createdAt))
      .limit(filters.pageSize)
      .offset((filters.page - 1) * filters.pageSize),
    db.select({ count: sql<number>`count(*)` }).from(writingSubmissions).where(where),
  ]);
  return { rows, total: Number(countRows[0]?.count ?? 0) };
}

export async function updateWritingSubmission(
  id: number,
  data: { status?: "pending" | "reviewing" | "done"; adminNotes?: string; isPaid?: number; paymentScreenshotUrl?: string | null; paymentStatus?: "unpaid" | "pending_review" | "approved" | "rejected"; deliveryStatus?: "pending_payment" | "pending_review" | "approved" | "in_progress" | "delivered" }
): Promise<void> {
  const db = await getDb();
  if (!db) {
    const index = inMemoryWritingSubmissions.findIndex((item) => item.id === id);
    if (index >= 0) inMemoryWritingSubmissions[index] = { ...inMemoryWritingSubmissions[index], ...data };
    return;
  }
  await db.update(writingSubmissions).set(data).where(eq(writingSubmissions.id, id));
}

// ─── Interview Bookings ───────────────────────────────────────────────────────
export async function insertInterviewBooking(data: InsertInterviewBooking): Promise<number> {
  const db = await getDb();
  if (!db) {
    const now = new Date();
    const id = nextInMemoryInterviewBookingId++;
    const booking: InterviewBooking = {
      id,
      name: data.name,
      wechat: data.wechat,
      userOpenId: data.userOpenId ?? null,
      phone: data.phone,
      university: data.university,
      faculty: data.faculty,
      interviewDate: data.interviewDate,
      coachingDate: data.coachingDate,
      serviceType: data.serviceType,
      scriptContent: data.scriptContent ?? null,
      notes: data.notes ?? null,
      interviewMode: data.interviewMode ?? "online",
      availableTimes: data.availableTimes ?? null,
      larkMeetingUrl: data.larkMeetingUrl ?? null,
      isPaid: data.isPaid ?? 0,
      status: data.status ?? "pending",
      adminNotes: data.adminNotes ?? null,
      createdAt: now,
    };
    inMemoryInterviewBookings.push(booking);
    return id;
  }
  const result = await db.insert(interviewBookings).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function countInterviewBookings(userOpenId: string, university: string, faculty: string): Promise<number> {
  const db = await getDb();
  if (!db) {
    return inMemoryInterviewBookings.filter((item) =>
      item.userOpenId === userOpenId && item.university === university && item.faculty === faculty
    ).length;
  }
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(interviewBookings)
    .where(and(
      eq(interviewBookings.userOpenId, userOpenId),
      eq(interviewBookings.university, university),
      eq(interviewBookings.faculty, faculty)
    ));
  return Number(rows[0]?.count ?? 0);
}

export async function countActiveInterviewBookings(userOpenId: string): Promise<number> {
  const db = await getDb();
  if (!db) {
    return inMemoryInterviewBookings.filter((item) =>
      item.userOpenId === userOpenId &&
      item.status !== "done"
    ).length;
  }
  const rows = await db.select({ count: sql<number>`count(*)` })
    .from(interviewBookings)
    .where(and(
      eq(interviewBookings.userOpenId, userOpenId),
      sql`${interviewBookings.status} <> 'done'`
    ));
  return Number(rows[0]?.count ?? 0);
}

export async function listInterviewBookings(filters: {
  page: number; pageSize: number;
  university?: string; faculty?: string;
  status?: "pending" | "reviewing" | "done";
  serviceType?: string; keyword?: string;
}): Promise<{ rows: InterviewBooking[]; total: number }> {
  const db = await getDb();
  if (!db) {
    const keyword = filters.keyword?.toLowerCase();
    const filtered = inMemoryInterviewBookings
      .filter((item) => !filters.university || item.university === filters.university)
      .filter((item) => !filters.faculty || item.faculty === filters.faculty)
      .filter((item) => !filters.status || item.status === filters.status)
      .filter((item) => !filters.serviceType || item.serviceType === filters.serviceType)
      .filter((item) => !keyword || [item.name, item.wechat, item.university, item.faculty, item.serviceType].some((value) => value.toLowerCase().includes(keyword)))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    const start = (filters.page - 1) * filters.pageSize;
    return { rows: filtered.slice(start, start + filters.pageSize), total: filtered.length };
  }
  const conditions = [];
  if (filters.university) conditions.push(eq(interviewBookings.university, filters.university));
  if (filters.faculty) conditions.push(eq(interviewBookings.faculty, filters.faculty));
  if (filters.status) conditions.push(eq(interviewBookings.status, filters.status));
  if (filters.serviceType) conditions.push(eq(interviewBookings.serviceType, filters.serviceType));
  if (filters.keyword) {
    const kw = `%${filters.keyword}%`;
    conditions.push(or(
      like(interviewBookings.name, kw),
      like(interviewBookings.wechat, kw),
      like(interviewBookings.university, kw),
    )!);
  }
  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const [rows, countRows] = await Promise.all([
    db.select().from(interviewBookings)
      .where(where)
      .orderBy(desc(interviewBookings.createdAt))
      .limit(filters.pageSize)
      .offset((filters.page - 1) * filters.pageSize),
    db.select({ count: sql<number>`count(*)` }).from(interviewBookings).where(where),
  ]);
  return { rows, total: Number(countRows[0]?.count ?? 0) };
}

export async function updateInterviewBooking(
  id: number,
  data: {
    status?: "pending" | "reviewing" | "done";
    adminNotes?: string;
    isPaid?: number;
    larkMeetingUrl?: string | null;
  }
): Promise<void> {
  const db = await getDb();
  if (!db) {
    const index = inMemoryInterviewBookings.findIndex((item) => item.id === id);
    if (index >= 0) inMemoryInterviewBookings[index] = { ...inMemoryInterviewBookings[index], ...data };
    return;
  }
  await db.update(interviewBookings).set(data).where(eq(interviewBookings.id, id));
}

// ─── Student queries ──────────────────────────────────────────────────────────
export async function bindStudentSchool(data: InsertStudentSchool): Promise<number> {
  const db = await getDb();
  if (!db) {
    const existing = inMemoryStudentSchools.find((item) =>
      item.userOpenId === data.userOpenId && item.university === data.university && item.faculty === data.faculty
    );
    if (existing) return existing.id;
    const school: StudentSchool = {
      id: nextInMemoryStudentSchoolId++,
      wechat: data.wechat,
      userOpenId: data.userOpenId ?? null,
      name: data.name,
      university: data.university,
      faculty: data.faculty,
      notes: data.notes ?? null,
      manualDeadlineDate: data.manualDeadlineDate ?? null,
      manualInterviewDate: data.manualInterviewDate ?? null,
      reminderEnabled: data.reminderEnabled ?? 0,
      reminderTaskUid: data.reminderTaskUid ?? null,
      createdAt: new Date(),
    };
    inMemoryStudentSchools.push(school);
    return school.id;
  }
  const result = await db.insert(studentSchools).values(data);
  return (result[0] as { insertId: number }).insertId;
}

export async function listStudentSchools(userOpenId: string): Promise<StudentSchool[]> {
  const db = await getDb();
  if (!db) {
    return inMemoryStudentSchools
      .filter((item) => item.userOpenId === userOpenId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  return db.select().from(studentSchools)
    .where(eq(studentSchools.userOpenId, userOpenId))
    .orderBy(desc(studentSchools.createdAt));
}

export async function removeStudentSchool(id: number, userOpenId: string): Promise<void> {
  const db = await getDb();
  if (!db) {
    const index = inMemoryStudentSchools.findIndex((item) => item.id === id && item.userOpenId === userOpenId);
    if (index >= 0) inMemoryStudentSchools.splice(index, 1);
    return;
  }
  await db.delete(studentSchools).where(
    and(eq(studentSchools.id, id), eq(studentSchools.userOpenId, userOpenId))
  );
}

export async function getStudentWritingProgress(userOpenId: string, university: string, faculty: string) {
  const db = await getDb();
  if (!db) {
    return inMemoryWritingSubmissions
      .filter((item) => item.userOpenId === userOpenId && item.university === university && item.faculty === faculty)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  return db.select().from(writingSubmissions)
    .where(and(
      eq(writingSubmissions.userOpenId, userOpenId),
      eq(writingSubmissions.university, university),
      eq(writingSubmissions.faculty, faculty)
    ))
    .orderBy(desc(writingSubmissions.createdAt));
}

export async function getMyWritingSubmissions(userOpenId: string) {
  const db = await getDb();
  if (!db) {
    return inMemoryWritingSubmissions
      .filter((item) => item.userOpenId === userOpenId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  return db.select().from(writingSubmissions)
    .where(eq(writingSubmissions.userOpenId, userOpenId))
    .orderBy(desc(writingSubmissions.createdAt));
}

export async function getMyBookings(userOpenId: string) {
  const db = await getDb();
  if (!db) {
    return inMemoryInterviewBookings
      .filter((item) => item.userOpenId === userOpenId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  return db.select().from(interviewBookings)
    .where(eq(interviewBookings.userOpenId, userOpenId))
    .orderBy(desc(interviewBookings.createdAt));
}

export async function getStudentInterviewProgress(userOpenId: string, university: string, faculty: string) {
  const db = await getDb();
  if (!db) {
    return inMemoryInterviewBookings
      .filter((item) => item.userOpenId === userOpenId && item.university === university && item.faculty === faculty)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
  return db.select().from(interviewBookings)
    .where(and(
      eq(interviewBookings.userOpenId, userOpenId),
      eq(interviewBookings.university, university),
      eq(interviewBookings.faculty, faculty)
    ))
    .orderBy(desc(interviewBookings.createdAt));
}

export async function getChecklistProgress(userOpenId: string, university: string, faculty: string): Promise<ChecklistProgress[]> {
  const db = await getDb();
  if (!db) {
    return inMemoryChecklistProgress.filter((item) =>
      item.userOpenId === userOpenId && item.university === university && item.faculty === faculty
    );
  }
  return db.select().from(checklistProgress)
    .where(and(
      eq(checklistProgress.userOpenId, userOpenId),
      eq(checklistProgress.university, university),
      eq(checklistProgress.faculty, faculty)
    ));
}

export async function toggleChecklistItem(
  userOpenId: string, contactWechat: string, university: string, faculty: string, itemKey: string, checked: boolean
): Promise<void> {
  const db = await getDb();
  if (!db) {
    const existing = inMemoryChecklistProgress.find((item) =>
      item.userOpenId === userOpenId && item.university === university && item.faculty === faculty && item.itemKey === itemKey
    );
    if (existing) {
      existing.checked = checked ? 1 : 0;
      existing.updatedAt = new Date();
      return;
    }
    inMemoryChecklistProgress.push({
      id: nextInMemoryChecklistProgressId++,
      wechat: contactWechat,
      userOpenId,
      university,
      faculty,
      itemKey,
      checked: checked ? 1 : 0,
      updatedAt: new Date(),
    });
    return;
  }
  await db.insert(checklistProgress)
    .values({ userOpenId, wechat: contactWechat, university, faculty, itemKey, checked: checked ? 1 : 0 })
    .onDuplicateKeyUpdate({ set: { checked: checked ? 1 : 0 } });
}

// ─── Admin accounts ───────────────────────────────────────────────────────────
export async function getAdminByUsername(username: string): Promise<AdminAccount | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(adminAccounts).where(eq(adminAccounts.username, username)).limit(1);
  return rows[0] ?? null;
}

export async function updateAdminLastLogin(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(adminAccounts).set({ lastLoginAt: new Date() }).where(eq(adminAccounts.id, id));
}

export async function listAllStudents(keyword?: string): Promise<{ wechat: string; name: string; schoolCount: number }[]> {
  const db = await getDb();
  if (!db) return [];
  const conditions = [];
  if (keyword) {
    const kw = `%${keyword}%`;
    conditions.push(or(
      like(studentSchools.wechat, kw),
      like(studentSchools.name, kw),
    )!);
  }
  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const rows = await db.select({
    wechat: studentSchools.wechat,
    name: studentSchools.name,
    schoolCount: sql<number>`count(*)`,
  })
    .from(studentSchools)
    .where(where)
    .groupBy(studentSchools.wechat, studentSchools.name)
    .orderBy(desc(sql`max(${studentSchools.createdAt})`));
  return rows.map(r => ({ wechat: r.wechat, name: r.name, schoolCount: Number(r.schoolCount) }));
}

// ─── Reminder ─────────────────────────────────────────────────────────────────
export async function setSchoolReminder(
  id: number, userOpenId: string, enabled: boolean, taskUid: string | null
): Promise<void> {
  const db = await getDb();
  if (!db) {
    const school = inMemoryStudentSchools.find((item) => item.id === id && item.userOpenId === userOpenId);
    if (school) {
      school.reminderEnabled = enabled ? 1 : 0;
      school.reminderTaskUid = taskUid;
    }
    return;
  }
  await db.update(studentSchools)
    .set({ reminderEnabled: enabled ? 1 : 0, reminderTaskUid: taskUid })
    .where(and(eq(studentSchools.id, id), eq(studentSchools.userOpenId, userOpenId)));
}

export async function getSchoolById(id: number): Promise<StudentSchool | null> {
  const db = await getDb();
  if (!db) return inMemoryStudentSchools.find((item) => item.id === id) ?? null;
  const rows = await db.select().from(studentSchools).where(eq(studentSchools.id, id)).limit(1);
  return rows[0] ?? null;
}

export async function listSchoolsWithReminder(): Promise<StudentSchool[]> {
  const db = await getDb();
  if (!db) return inMemoryStudentSchools.filter((item) => item.reminderEnabled === 1);
  return db.select().from(studentSchools)
    .where(eq(studentSchools.reminderEnabled, 1));
}

// ─── Lark synced data ─────────────────────────────────────────────────────────
export async function clearLarkUniversities(): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(larkUniversities);
}

export async function upsertLarkUniversity(data: InsertLarkUniversity): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { subject, larkRecordId, ...rest } = data;
  await db.insert(larkUniversities)
    .values(data)
    .onDuplicateKeyUpdate({ set: { ...rest, lastSyncedAt: new Date() } });
}

/**
 * 批量插入院校数据（每批 200 条，用于全量同步后快速写入）
 */
export async function batchInsertLarkUniversities(rows: InsertLarkUniversity[]): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const BATCH_SIZE = 200;
  for (let i = 0; i < rows.length; i += BATCH_SIZE) {
    const batch = rows.slice(i, i + BATCH_SIZE);
    await db.insert(larkUniversities).values(batch);
  }
}

export async function listLarkUniversities(): Promise<LarkUniversity[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(larkUniversities)
    .where(eq(larkUniversities.published, 1))
    .orderBy(larkUniversities.universityName, larkUniversities.faculty, larkUniversities.dept);
}

export async function clearLarkAdmissionSchedules(): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(larkAdmissionSchedules);
}

export async function upsertLarkAdmissionSchedule(data: InsertLarkAdmissionSchedule): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { subject, larkRecordId, ...rest } = data;
  await db.insert(larkAdmissionSchedules)
    .values(data)
    .onDuplicateKeyUpdate({ set: { ...rest, lastSyncedAt: new Date() } });
}

/**
 * 批量插入出愿日程数据（每批 200 条，用于全量同步后快速写入）
 */
export async function batchInsertLarkAdmissionSchedules(rows: InsertLarkAdmissionSchedule[]): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const BATCH_SIZE = 200;
  for (let i = 0; i < rows.length; i += BATCH_SIZE) {
    const batch = rows.slice(i, i + BATCH_SIZE);
    await db.insert(larkAdmissionSchedules).values(batch);
  }
}

export async function listLarkAdmissionSchedules(): Promise<LarkAdmissionSchedule[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(larkAdmissionSchedules)
    .where(eq(larkAdmissionSchedules.published, 1))
    .orderBy(larkAdmissionSchedules.university, larkAdmissionSchedules.faculty, larkAdmissionSchedules.dept);
}


// ─── Lark 自动同步配置 ─────────────────────────────────────────────────────────

/**
 * 获取当前同步配置（始终只有一行，不存在则返回默认值）
 */
export async function getLarkSyncConfig(): Promise<LarkSyncConfig | null> {
  const db = await getDb();
  if (!db) return null;
  const rows = await db.select().from(larkSyncConfig).limit(1);
  return rows[0] ?? null;
}

/**
 * 更新同步配置（upsert：存在则更新，不存在则插入）
 */
export async function upsertLarkSyncConfig(
  patch: Partial<Pick<LarkSyncConfig, "cronTaskUid" | "cronExpression" | "enabled" | "lastAutoSyncedAt" | "lastSyncResult">>
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await getLarkSyncConfig();
  const now = new Date();
  if (existing) {
    await db.update(larkSyncConfig)
      .set({ ...patch, updatedAt: now })
      .where(eq(larkSyncConfig.id, existing.id));
  } else {
    await db.insert(larkSyncConfig).values({
      cronExpression: "0 */30 * * * *",
      enabled: 0,
      ...patch,
      createdAt: now,
      updatedAt: now,
    });
  }
}
