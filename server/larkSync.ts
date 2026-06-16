import { ENV } from "./_core/env";
import {
  clearLarkAdmissionSchedules,
  clearLarkUniversities,
  batchInsertLarkUniversities,
  batchInsertLarkAdmissionSchedules,
} from "./db";
import type { InsertLarkAdmissionSchedule, InsertLarkUniversity } from "../drizzle/schema";

type Subject = "liberal_arts" | "science";
type LarkFieldValue = string | number | boolean | null | undefined | Array<unknown> | Record<string, unknown>;
type LarkRecord = { record_id: string; fields: Record<string, LarkFieldValue> };

const LARK_API_BASE = "https://open.larksuite.com";
const PAGE_SIZE = 500;

const DEFAULT_WENKE_APP_TOKEN = "SIiqbiyzValoCBs93ZxjCNCJp6e";
const DEFAULT_WENKE_TABLE_ID = "tblvlQ3Tk4TbWGhv";
const DEFAULT_RIKE_APP_TOKEN = "ShszbEnNkaGj7HsiioijXLWWpWh";
const DEFAULT_RIKE_TABLE_ID = "tblZgstMGvZ9DjYz";

function assertLarkCredentials() {
  if (!ENV.larkAppId || !ENV.larkAppSecret) {
    throw new Error("Lark App ID 或 App Secret 未配置。请在服务器环境变量中设置 LARK_APP_ID 与 LARK_APP_SECRET。");
  }
}

function toText(value: LarkFieldValue): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (item === null || item === undefined) return "";
        if (typeof item === "string" || typeof item === "number" || typeof item === "boolean") return String(item);
        if (typeof item === "object") {
          const obj = item as Record<string, unknown>;
          return String(obj.text ?? obj.name ?? obj.title ?? obj.value ?? obj.url ?? "");
        }
        return "";
      })
      .filter(Boolean)
      .join(", ")
      .trim();
  }
  const obj = value as Record<string, unknown>;
  return String(obj.text ?? obj.name ?? obj.title ?? obj.value ?? obj.url ?? JSON.stringify(obj)).trim();
}

function normalizeDateLike(text: string): string {
  const value = text.trim();
  if (!value) return "";
  const full = value.match(/(20\d{2})[\/\-.年](\d{1,2})[\/\-.月](\d{1,2})/);
  if (full) return `${full[1]}-${full[2].padStart(2, "0")}-${full[3].padStart(2, "0")}`;
  const md = value.match(/(\d{1,2})[\/\-.月](\d{1,2})/);
  if (md) {
    const year = new Date().getFullYear();
    return `${year}-${md[1].padStart(2, "0")}-${md[2].padStart(2, "0")}`;
  }
  return value;
}

function firstField(fields: Record<string, LarkFieldValue>, aliases: string[], normalizeDate = false): string {
  for (const alias of aliases) {
    if (Object.prototype.hasOwnProperty.call(fields, alias)) {
      const text = toText(fields[alias]);
      if (text) return normalizeDate ? normalizeDateLike(text) : text;
    }
  }
  const entries = Object.entries(fields);
  for (const alias of aliases) {
    const compactAlias = alias.replace(/\s+/g, "").toLowerCase();
    const found = entries.find(([key, value]) => key.replace(/\s+/g, "").toLowerCase().includes(compactAlias) && toText(value));
    if (found) {
      const text = toText(found[1]);
      return normalizeDate ? normalizeDateLike(text) : text;
    }
  }
  return "";
}

function firstNumber(fields: Record<string, LarkFieldValue>, aliases: string[]): number | null {
  const text = firstField(fields, aliases).replace(/,/g, "");
  if (!text) return null;
  const match = text.match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const value = Number(match[0]);
  return Number.isFinite(value) ? Math.round(value) : null;
}

function normalizeUniversityType(raw: string): "国立" | "公立" | "私立" {
  if (raw.includes("国立")) return "国立";
  if (raw.includes("公立")) return "公立";
  return "私立";
}

function normalizeTier(raw: string): "顶尖" | "高等级" | "中位校" | "保底校" {
  if (/顶|top|s|难关|上位/i.test(raw)) return "顶尖";
  if (/高|a/i.test(raw)) return "高等级";
  if (/保底|安全|滑り止め|c/i.test(raw)) return "保底校";
  return "中位校";
}

function isPublished(fields: Record<string, LarkFieldValue>): number {
  const raw = firstField(fields, ["发布", "是否发布", "published", "公开", "显示", "上线"]);
  if (!raw) return 1;
  return /^(1|true|yes|y|是|发布|公开|显示|上线)$/i.test(raw) ? 1 : 0;
}

function mapUniversityRecord(record: LarkRecord, subject: Subject): InsertLarkUniversity | null {
  const f = record.fields;
  const universityName = firstField(f, ["大学名", "大学", "学校名", "院校", "University"]);
  const faculty = firstField(f, ["学部", "专业", "Faculty"]);
  if (!universityName || !faculty) return null;
  return {
    subject,
    larkRecordId: record.record_id,
    universityName,
    faculty,
    dept: firstField(f, ["学科", "专攻", "课程", "Department"]),
    type: normalizeUniversityType(firstField(f, ["学校类型", "类型", "国公私立", "设立", "大学类型"])),
    region: firstField(f, ["地区", "地域", "都道府县", "所在地", "Region"]) || "关东",
    tier: normalizeTier(firstField(f, ["层级", "档位", "难度", "等级", "Tier"])),
    tierRaw: firstField(f, ["层级原文", "档位原文", "难度", "等级", "Tier"]),
    batch: firstField(f, ["入试方式", "批次", "日程", "Batch"]),
    examType: firstField(f, ["校内考", "考试内容", "考试形式", "选考方式", "Exam"]),
    ejuJapanese: firstField(f, ["EJU日语", "日本語", "日语", "EJU 日本語"]),
    ejuMath: firstField(f, ["EJU数学", "数学", "EJU 数学"]),
    ejuSocial: firstField(f, ["EJU综合", "综合科目", "文综", "EJU 総合科目"]),
    ejuSessions: firstField(f, ["EJU时期", "EJU可用回", "EJU出题语言", "留考回数", "EJU"]),
    englishReq: firstField(f, ["英语", "英语要求", "英語", "外部英语", "English"]),
    motivationLetter: firstField(f, ["志望理由书", "志望理由書", "理由书", "出愿理由", "Motivation"]),
    scoreMin: firstNumber(f, ["最低分", "合格最低点", "EJU最低", "分数线", "参考线", "scoreMin"]),
    scoreMid: firstNumber(f, ["中位分", "平均分", "合格平均", "scoreMid"]),
    jpMin: firstNumber(f, ["日语最低", "日本語最低", "jpMin"]),
    jpMid: firstNumber(f, ["日语中位", "日本語平均", "jpMid"]),
    notes: firstField(f, ["备注", "注意事项", "补充", "Notes"]),
    published: isPublished(f),
    lastSyncedAt: new Date(),
  };
}

function mapScheduleRecord(record: LarkRecord, subject: Subject): InsertLarkAdmissionSchedule | null {
  const f = record.fields;
  const university = firstField(f, ["大学名", "大学", "学校名", "院校", "University"]);
  const faculty = firstField(f, ["学部", "专业", "Faculty"]);
  if (!university || !faculty) return null;
  return {
    subject,
    larkRecordId: record.record_id,
    university,
    universityBase: firstField(f, ["大学简称", "大学Base", "大学名", "大学"]) || university,
    faculty,
    dept: firstField(f, ["学科", "专攻", "课程", "Department"]),
    type: normalizeUniversityType(firstField(f, ["学校类型", "类型", "国公私立", "设立", "大学类型"])),
    region: firstField(f, ["地区", "地域", "都道府县", "所在地", "Region"]) || "关东",
    tier: normalizeTier(firstField(f, ["层级", "档位", "难度", "等级", "Tier"])),
    applicationStartOnline: firstField(f, ["报名开始", "网上出愿开始", "出愿开始", "applicationStartOnline"], true),
    applicationEndOnline: firstField(f, ["报名截止", "网上出愿截止", "出愿截止", "applicationEndOnline"], true),
    applicationStartDoc: firstField(f, ["材料邮寄开始", "书类开始", "出愿书类开始", "applicationStartDoc"], true),
    applicationEndDoc: firstField(f, ["材料截止", "书类截止", "邮寄截止", "必着", "applicationEndDoc"], true),
    examDate: firstField(f, ["考试日", "校内考日", "笔试日", "examDate"], true),
    interviewDate: firstField(f, ["面试日", "面试日期", "正式面试日期", "interviewDate"], true),
    resultDate: firstField(f, ["合格发表日", "发表日", "结果公布", "resultDate"], true),
    recruitmentUrl: firstField(f, ["募集要项", "募集要项URL", "官网链接", "PDF", "recruitmentUrl"]),
    recruitmentYear: firstField(f, ["年度", "募集年度", "recruitmentYear"]),
    published: isPublished(f),
    lastSyncedAt: new Date(),
  };
}

async function larkFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${LARK_API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...(init.headers ?? {}),
    },
  });
  const data = await res.json() as { code?: number; msg?: string } & T;
  if (!res.ok || (typeof data.code === "number" && data.code !== 0)) {
    throw new Error(`Lark API 调用失败：HTTP ${res.status}, code=${data.code}, msg=${data.msg}`);
  }
  return data;
}

export async function getTenantAccessToken(): Promise<string> {
  assertLarkCredentials();
  const data = await larkFetch<{ tenant_access_token?: string }>("/open-apis/auth/v3/tenant_access_token/internal", {
    method: "POST",
    body: JSON.stringify({ app_id: ENV.larkAppId, app_secret: ENV.larkAppSecret }),
  });
  if (!data.tenant_access_token) throw new Error("Lark 未返回 tenant_access_token");
  return data.tenant_access_token;
}

export async function fetchAllLarkRecords(token: string, appToken: string, tableId: string): Promise<LarkRecord[]> {
  const records: LarkRecord[] = [];
  let pageToken = "";
  do {
    const params = new URLSearchParams({ page_size: String(PAGE_SIZE) });
    if (pageToken) params.set("page_token", pageToken);
    const data = await larkFetch<{ data?: { items?: LarkRecord[]; has_more?: boolean; page_token?: string } }>(
      `/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/records/search?${params.toString()}`,
      { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({}) },
    );
    records.push(...(data.data?.items ?? []));
    pageToken = data.data?.page_token ?? "";
    if (!data.data?.has_more) break;
  } while (pageToken);
  return records;
}

function getLarkSources() {
  return [
    {
      subject: "liberal_arts" as const,
      appToken: ENV.larkWenkeAppToken || DEFAULT_WENKE_APP_TOKEN,
      tableId: ENV.larkWenkeTableId || DEFAULT_WENKE_TABLE_ID,
    },
    {
      subject: "science" as const,
      appToken: ENV.larkRikeAppToken || DEFAULT_RIKE_APP_TOKEN,
      tableId: ENV.larkRikeTableId || DEFAULT_RIKE_TABLE_ID,
    },
  ];
}

export async function syncUniversitiesFromLark(): Promise<{ subject: Subject; fetched: number; imported: number }[]> {
  const token = await getTenantAccessToken();
  await clearLarkUniversities();
  const result: { subject: Subject; fetched: number; imported: number }[] = [];
  for (const source of getLarkSources()) {
    const records = await fetchAllLarkRecords(token, source.appToken, source.tableId);
    const rows: InsertLarkUniversity[] = [];
    for (const record of records) {
      const row = mapUniversityRecord(record, source.subject);
      if (row) rows.push(row);
    }
    if (rows.length > 0) {
      await batchInsertLarkUniversities(rows);
    }
    result.push({ subject: source.subject, fetched: records.length, imported: rows.length });
  }
  return result;
}

export async function syncSchedulesFromLark(): Promise<{ subject: Subject; fetched: number; imported: number }[]> {
  const token = await getTenantAccessToken();
  await clearLarkAdmissionSchedules();
  const result: { subject: Subject; fetched: number; imported: number }[] = [];
  for (const source of getLarkSources()) {
    const records = await fetchAllLarkRecords(token, source.appToken, source.tableId);
    const rows: InsertLarkAdmissionSchedule[] = [];
    for (const record of records) {
      const row = mapScheduleRecord(record, source.subject);
      if (row) rows.push(row);
    }
    if (rows.length > 0) {
      await batchInsertLarkAdmissionSchedules(rows);
    }
    result.push({ subject: source.subject, fetched: records.length, imported: rows.length });
  }
  return result;
}

export async function syncAllFromLark() {
  const universities = await syncUniversitiesFromLark();
  const schedules = await syncSchedulesFromLark();
  return { success: true as const, universities, schedules, syncedAt: new Date().toISOString() };
}
