import { int, mysqlEnum, mysqlTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  /** 学生本人填写的简体中文姓名；微信昵称继续保存在 name 字段 */
  chineseName: varchar("chineseName", { length: 100 }),
  /** 学科属性：liberal_arts=文科，science=理科 */
  subject: mysqlEnum("subject", ["liberal_arts", "science"]),
  /** 首次登录资料是否已填写完成：0=未完成，1=已完成 */
  profileCompleted: int("profileCompleted").default(0).notNull(),
  /** CRM 是否核对通过：当前预留字段，CRM 未接入时填写后直接置为 1 */
  crmVerified: int("crmVerified").default(0).notNull(),
  profileCompletedAt: timestamp("profileCompletedAt"),
  crmCheckedAt: timestamp("crmCheckedAt"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── EJU 学习进度表 ───────────────────────────────────────────────────────────
export const ejuScores = mysqlTable("ejuScores", {
  id: int("id").autoincrement().primaryKey(),
  userOpenId: varchar("userOpenId", { length: 64 }).notNull().unique(),
  subject: mysqlEnum("subject", ["liberal_arts", "science"]).notNull(),
  // 文科科目
  jpTarget: int("jpTarget"),
  jpScore: int("jpScore"),
  socialTarget: int("socialTarget"),
  socialScore: int("socialScore"),
  math1Target: int("math1Target"),
  math1Score: int("math1Score"),
  // 理科科目
  scienceSubject1: mysqlEnum("scienceSubject1", ["physics", "chemistry", "biology"]),
  scienceSubject2: mysqlEnum("scienceSubject2", ["physics", "chemistry", "biology"]),
  science1Target: int("science1Target"),
  science1Score: int("science1Score"),
  science2Target: int("science2Target"),
  science2Score: int("science2Score"),
  math2Target: int("math2Target"),
  math2Score: int("math2Score"),
  // 通用
  englishType: varchar("englishType", { length: 20 }),
  englishTarget: int("englishTarget"),
  englishScore: int("englishScore"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type EjuScore = typeof ejuScores.$inferSelect;
export type InsertEjuScore = typeof ejuScores.$inferInsert;

// ─── 报考计划表 ────────────────────────────────────────────────────────────────
export const applicationPlans = mysqlTable("applicationPlans", {
  id: int("id").autoincrement().primaryKey(),
  userOpenId: varchar("userOpenId", { length: 64 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  dept: varchar("dept", { length: 200 }),
  tier: mysqlEnum("tier", ["reach", "match", "safety"]).notNull(),
  source: mysqlEnum("source", ["ai_recommend", "manual"]).default("manual").notNull(),
  hasMotivationLetter: int("hasMotivationLetter").default(0).notNull(),
  hasInterview: int("hasInterview").default(0).notNull(),
  /** 系统无法自动匹配时，由学员手动填写的出愿截止日 */
  manualDeadlineDate: varchar("manualDeadlineDate", { length: 20 }),
  /** 系统无法自动匹配时，由学员手动填写的正式面试日期 */
  manualInterviewDate: varchar("manualInterviewDate", { length: 20 }),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
}, (t) => ({
  uniqPlan: uniqueIndex("uq_plan_user_univ_faculty").on(t.userOpenId, t.university, t.faculty),
}));

export type ApplicationPlan = typeof applicationPlans.$inferSelect;
export type InsertApplicationPlan = typeof applicationPlans.$inferInsert;

// ─── 志望理由书修改申请表 ───────────────────────────────────────────────────────
export const writingSubmissions = mysqlTable("writingSubmissions", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  /** 登录账号 openId：用于服务端账号隔离；wechat 仅保留为联系方式 */
  userOpenId: varchar("userOpenId", { length: 64 }),
  phone: varchar("phone", { length: 30 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  serviceType: varchar("serviceType", { length: 20 }).default("normal").notNull(),
  deadline: varchar("deadline", { length: 50 }).notNull(),
  essayContent: text("essayContent").notNull(),
  notes: text("notes"),
  isPaid: int("isPaid").default(0).notNull(),
  /** 加急修改缴费截图 S3 URL */
  paymentScreenshotUrl: text("paymentScreenshotUrl"),
  /** 加急修改付款状态: unpaid=未付款, pending_review=待审批, approved=已审批通过, rejected=已驳回 */
  paymentStatus: mysqlEnum("paymentStatus", ["unpaid", "pending_review", "approved", "rejected"]).default("unpaid").notNull(),
  deliveryStatus: mysqlEnum("deliveryStatus", ["pending_payment", "pending_review", "approved", "in_progress", "delivered"]).default("in_progress").notNull(),
  status: mysqlEnum("status", ["pending", "reviewing", "done"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
export type WritingSubmission = typeof writingSubmissions.$inferSelect;
export type InsertWritingSubmission = typeof writingSubmissions.$inferInsert;

// ─── 面试辅导预约表 ────────────────────────────────────────────────────────────
export const interviewBookings = mysqlTable("interviewBookings", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  /** 登录账号 openId：用于服务端账号隔离；wechat 仅保留为联系方式 */
  userOpenId: varchar("userOpenId", { length: 64 }),
  phone: varchar("phone", { length: 30 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  interviewDate: varchar("interviewDate", { length: 50 }).notNull(),
  coachingDate: varchar("coachingDate", { length: 50 }).notNull(),
  serviceType: varchar("serviceType", { length: 50 }).notNull(),
  scriptContent: text("scriptContent"),
  notes: text("notes"),
  /** online = 线上（Lark会议），offline = 线下 */
  interviewMode: varchar("interviewMode", { length: 20 }).default("online").notNull(),
  /** 学员提交的5个可用时间段，JSON 字符串存储 */
  availableTimes: text("availableTimes"),
  /** 管理员填写的 Lark 会议链接（线上时使用） */
  larkMeetingUrl: text("larkMeetingUrl"),
  isPaid: int("isPaid").default(0).notNull(),
  status: mysqlEnum("status", ["pending", "reviewing", "done"]).default("pending").notNull(),
  adminNotes: text("adminNotes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type InterviewBooking = typeof interviewBookings.$inferSelect;
export type InsertInterviewBooking = typeof interviewBookings.$inferInsert;

// ─── 学员出愿学校绑定表（保留兼容） ──────────────────────────────────────────────
export const studentSchools = mysqlTable("studentSchools", {
  id: int("id").autoincrement().primaryKey(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  /** 登录账号 openId：用于服务端账号隔离；wechat 仅保留为联系方式 */
  userOpenId: varchar("userOpenId", { length: 64 }),
  name: varchar("name", { length: 100 }).notNull(),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  notes: text("notes"),
  /** 手动出愿截止日：数据库无匹配日程时由学员选择，格式 YYYY-MM-DD */
  manualDeadlineDate: text("manualDeadlineDate"),
  /** 手动面试日期：数据库无匹配日程时由学员选择，格式 YYYY-MM-DD */
  manualInterviewDate: text("manualInterviewDate"),
  /** 1 = 已开启提醒, 0 = 未开启 */
  reminderEnabled: int("reminderEnabled").default(0).notNull(),
  /** Heartbeat 任务 UID，用于更新/删除定时任务 */
  reminderTaskUid: varchar("reminderTaskUid", { length: 65 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type StudentSchool = typeof studentSchools.$inferSelect;
export type InsertStudentSchool = typeof studentSchools.$inferInsert;

// ─── 出愿清单勾选状态表 ────────────────────────────────────────────────────────
export const checklistProgress = mysqlTable("checklistProgress", {
  id: int("id").autoincrement().primaryKey(),
  wechat: varchar("wechat", { length: 100 }).notNull(),
  /** 登录账号 openId：用于服务端账号隔离；wechat 仅保留为联系方式 */
  userOpenId: varchar("userOpenId", { length: 64 }),
  university: varchar("university", { length: 200 }).notNull(),
  faculty: varchar("faculty", { length: 200 }).notNull(),
  itemKey: varchar("itemKey", { length: 100 }).notNull(),
  checked: int("checked").default(0).notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
}, (t) => ({
  uniqItem: uniqueIndex("uq_checklist_item").on(t.userOpenId, t.university, t.faculty, t.itemKey),
}));

export type ChecklistProgress = typeof checklistProgress.$inferSelect;
export type InsertChecklistProgress = typeof checklistProgress.$inferInsert;

// ─── 管理员账号表 ──────────────────────────────────────────────────────────────
export const adminAccounts = mysqlTable("adminAccounts", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 64 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  displayName: varchar("displayName", { length: 100 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  lastLoginAt: timestamp("lastLoginAt"),
});

export type AdminAccount = typeof adminAccounts.$inferSelect;
