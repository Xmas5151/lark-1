// 我的服务专栏 — 整合「出愿进度」与「我的预约」
// 学员输入微信号后，通过顶部 Tab 切换查看出愿进度和预约记录
import { useState, useMemo, useCallback } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import {
  ChevronDown, ChevronUp, Plus, Trash2, CheckCircle2, Circle,
  FileText, Calendar, ClipboardList, MessageSquare, BookOpen, X,
  AlertTriangle, Clock, CheckCircle, Bell, BellOff,
  Video, MapPin, ExternalLink, AlertCircle, Loader2,
  User, Phone, Zap, Send, LayoutDashboard
} from "lucide-react";
import type { AdmissionEvent, FacultySchedule } from "@/data/admissionSchedule";
import { useAdmissionScheduleData } from "@/hooks/useLarkData";

// ─── 倒计时工具函数 ────────────────────────────────────────────────────────────
function daysUntil(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  if (isNaN(target.getTime())) return null;
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}
function getUrgencyConfig(days: number | null): {
  label: string; bg: string; text: string; border: string;
  icon: "expired" | "critical" | "warning" | "normal" | "future";
} {
  if (days === null) return { label: "", bg: "transparent", text: "var(--gray-400)", border: "transparent", icon: "future" };
  if (days < 0)  return { label: "已过期", bg: "var(--gray-50)", text: "var(--gray-400)", border: "var(--gray-200)", icon: "expired" };
  if (days === 0) return { label: "今日截止", bg: "var(--red-soft)", text: "var(--red)", border: "rgba(232,0,45,0.25)", icon: "critical" };
  if (days <= 7)  return { label: `还剩 ${days} 天`, bg: "var(--red-soft)", text: "var(--red)", border: "rgba(232,0,45,0.2)", icon: "critical" };
  if (days <= 30) return { label: `还剩 ${days} 天`, bg: "#FFFBEB", text: "#D97706", border: "rgba(217,119,6,0.2)", icon: "warning" };
  return { label: `还剩 ${days} 天`, bg: "var(--blue-soft)", text: "var(--blue)", border: "rgba(0,82,204,0.15)", icon: "normal" };
}
function extractKeyDates(admissionInfo: AdmissionEvent, faculty: string) {
  const dates: { label: string; value: string; priority: number }[] = [];
  if (admissionInfo.applicationStartOnline) dates.push({ label: "网络出愿开始", value: admissionInfo.applicationStartOnline, priority: 2 });
  if (admissionInfo.applicationEndOnline)   dates.push({ label: "网络出愿截止", value: admissionInfo.applicationEndOnline,   priority: 1 });
  if (admissionInfo.applicationStartDoc)    dates.push({ label: "材料寄送开始", value: admissionInfo.applicationStartDoc,    priority: 2 });
  if (admissionInfo.applicationEndDoc)      dates.push({ label: "材料寄送截止", value: admissionInfo.applicationEndDoc,      priority: 1 });
  const fs = admissionInfo.faculties.find(f => f.faculty === faculty);
  if (fs) {
    if (fs.examDate)      dates.push({ label: "笔试日期", value: fs.examDate,      priority: 1 });
    if (fs.interviewDate) dates.push({ label: "面试日期", value: fs.interviewDate, priority: 1 });
    if (fs.resultDate)    dates.push({ label: "结果公布", value: fs.resultDate,    priority: 2 });
  }
  return dates;
}
function getNextDeadline(admissionInfo: AdmissionEvent | undefined, faculty: string): { label: string; value: string; days: number } | null {
  if (!admissionInfo) return null;
  const dates = extractKeyDates(admissionInfo, faculty);
  const upcoming = dates
    .map(d => ({ ...d, days: daysUntil(d.value) ?? Infinity }))
    .filter(d => d.days >= 0)
    .sort((a, b) => a.days - b.days || a.priority - b.priority);
  if (upcoming.length === 0) return null;
  const first = upcoming[0];
  return { label: first.label, value: first.value, days: first.days };
}
function getApplicationDeadline(admissionInfo: AdmissionEvent | undefined): string | null {
  if (!admissionInfo) return null;
  const candidates = [admissionInfo.applicationEndOnline, admissionInfo.applicationEndDoc].filter(Boolean) as string[];
  if (candidates.length === 0) return null;
  const sorted = candidates
    .map(value => ({ value, days: daysUntil(value) }))
    .filter((item): item is { value: string; days: number } => item.days !== null)
    .sort((a, b) => {
      if (a.days >= 0 && b.days < 0) return -1;
      if (a.days < 0 && b.days >= 0) return 1;
      return a.days >= 0 ? a.days - b.days : b.days - a.days;
    });
  return sorted[0]?.value ?? candidates[0];
}
function getInterviewDate(admissionInfo: AdmissionEvent | undefined, faculty: string): string | null {
  return admissionInfo?.faculties.find(f => f.faculty === faculty)?.interviewDate ?? null;
}
function formatDateStatus(dateStr: string | null | undefined): string {
  const days = daysUntil(dateStr ?? "");
  if (!dateStr || days === null) return "未设置";
  if (days < 0) return `已截止（${dateStr}）`;
  if (days === 0) return `今日截止（${dateStr}）`;
  return `还剩 ${days} 天（${dateStr}）`;
}

// ─── 出愿清单数据 ──────────────────────────────────────────────────────────────
const CHECKLIST_SECTIONS = [
  { id: "identity", phase: "01", title: "身份证明材料", items: [
    { id: "passport", text: "护照复印件（个人信息页）" },
    { id: "photo", text: "证件照（3cm×4cm，白底，近6个月内）" },
    { id: "residence-card", text: "在留卡复印件（正反面）" },
  ]},
  { id: "academic", phase: "02", title: "学历证明材料", items: [
    { id: "diploma", text: "最终学历毕业证书（原件+日语认证翻译）" },
    { id: "transcript", text: "成绩单（原件+日语认证翻译）" },
    { id: "language-cert", text: "日语能力证明（JLPT N2以上或EJU成绩）" },
  ]},
  { id: "application", phase: "03", title: "出愿材料", items: [
    { id: "application-form", text: "出愿书（大学指定格式，手写或打印）" },
    { id: "essay", text: "志望理由书（志望理由書）" },
    { id: "research-plan", text: "研究计划书（研究計画書，研究生/大学院用）" },
    { id: "recommendation", text: "推荐信（推薦状，部分大学要求）" },
  ]},
  { id: "finance", phase: "04", title: "经济能力证明", items: [
    { id: "bank-statement", text: "银行存款证明（近3个月，日语翻译）" },
    { id: "sponsor-letter", text: "经费支付承诺书（保证人签字）" },
    { id: "income-proof", text: "保证人收入证明（在职证明+工资单）" },
  ]},
  { id: "fee", phase: "05", title: "出愿费用", items: [
    { id: "application-fee", text: "出愿检定料（按大学规定缴纳）" },
    { id: "fee-receipt", text: "缴费收据（保留备用）" },
  ]},
];
const ALL_CHECKLIST_ITEMS = CHECKLIST_SECTIONS.flatMap(s => s.items.map(i => ({ ...i, sectionTitle: s.title, phase: s.phase })));

// ─── 预约状态配置 ─────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; border: string; dot: string }> = {
  // 旧状态（面试预约用）
  pending:   { label: "受付中", color: "#92400E", bg: "#FFFBEB", border: "#FDE68A", dot: "#D97706" },
  reviewing: { label: "已发放链接 / 5G教室", color: "#1D4ED8", bg: "#EFF6FF", border: "#BFDBFE", dot: "#3B82F6" },
  done:      { label: "已完成", color: "#166534", bg: "#F0FDF4", border: "#BBF7D0", dot: "#22C55E" },
  // 新状态（志望理由书交付状态）
  pending_payment: { label: "待付款", color: "#DC2626", bg: "#FEF2F2", border: "#FECACA", dot: "#EF4444" },
  pending_review:  { label: "审批中", color: "#D97706", bg: "#FEF3C7", border: "#FCD34D", dot: "#F59E0B" },
  approved:        { label: "审批完成", color: "#0891B2", bg: "#ECFDF5", border: "#A7F3D0", dot: "#06B6D4" },
  in_progress:     { label: "修改中", color: "#1D4ED8", bg: "#EFF6FF", border: "#BFDBFE", dot: "#3B82F6" },
  delivered:       { label: "修改完毕", color: "#166534", bg: "#F0FDF4", border: "#BBF7D0", dot: "#22C55E" },
};

function formatDate(dateStr: string | Date): string {
  if (!dateStr) return "—";
  const d = typeof dateStr === "string" ? new Date(dateStr) : dateStr;
  return d.toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });
}

function CountdownBadge({ date }: { date: string }) {
  const days = daysUntil(date);
  if (days === null) return null;
  if (days < 0) return <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#F3F4F6", color: "#9CA3AF", fontWeight: 600 }}>已过</span>;
  if (days === 0) return <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#FEF2F2", color: "#EF4444", fontWeight: 600 }}>今日</span>;
  if (days <= 7) return <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#FEF2F2", color: "#EF4444", fontWeight: 600 }}>还剩 {days} 天</span>;
  if (days <= 30) return <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#FFFBEB", color: "#D97706", fontWeight: 600 }}>还剩 {days} 天</span>;
  return <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#EFF6FF", color: "#3B82F6", fontWeight: 600 }}>还剩 {days} 天</span>;
}

// ─── 面试预约卡片 ─────────────────────────────────────────────────────────────
type Booking = {
  id: number; name: string; wechat: string; phone: string;
  university: string; faculty: string; serviceType: string;
  interviewMode?: string | null; availableTimes?: string | null;
  larkMeetingUrl?: string | null; scriptContent?: string | null;
  adminReply?: string | null; status: string;
  interviewDate?: string | null; createdAt: Date | string;
};

function InterviewCard({ booking }: { booking: Booking }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
  const isOnline = booking.interviewMode === "online";
  const times: string[] = (() => {
    try { return JSON.parse(booking.availableTimes ?? "[]"); } catch { return []; }
  })();

  return (
    <div style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "0.875rem", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
      <div style={{ padding: "1rem 1.25rem", display: "flex", alignItems: "flex-start", gap: "0.875rem" }}>
        <div style={{ width: "2rem", height: "2rem", borderRadius: "0.5rem", background: "#F5F3FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <MessageSquare size={14} style={{ color: "#7C3AED" }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" as const }}>
            <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#111827" }}>{booking.university} · {booking.faculty}</span>
            <span style={{ fontSize: "0.72rem", padding: "0.15rem 0.5rem", borderRadius: "999px", background: status.bg, color: status.color, border: `1px solid ${status.border}`, fontWeight: 600 }}>{status.label}</span>
            <span style={{ fontSize: "0.72rem", padding: "0.15rem 0.5rem", borderRadius: "999px", background: isOnline ? "#EFF6FF" : "#F0FDF4", color: isOnline ? "#1D4ED8" : "#166534", fontWeight: 600 }}>
              {isOnline ? "线上" : "线下"}
            </span>
            <span style={{ fontSize: "0.72rem", padding: "0.15rem 0.5rem", borderRadius: "999px", background: "#F5F3FF", color: "#7C3AED", fontWeight: 600 }}>
              {booking.serviceType === "script" ? "面试稿梳理" : "模拟面试"}
            </span>
          </div>
          <div style={{ fontSize: "0.78rem", color: "#6B7280", marginTop: "0.3rem" }}>
            提交于 {formatDate(booking.createdAt)}
          </div>
        </div>
        <button onClick={() => setExpanded(!expanded)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", padding: "0.25rem", flexShrink: 0 }}>
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
      {expanded && (
        <div style={{ padding: "0 1.25rem 1.25rem", borderTop: "1px solid #F3F4F6" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", paddingTop: "1rem" }}>
            {/* 可用时间段 */}
            {times.length > 0 && (
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#374151", marginBottom: "0.4rem" }}>已提交的可用时间段</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                  {times.map((t, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.82rem", color: "#374151" }}>
                      <span style={{ width: "1.25rem", height: "1.25rem", borderRadius: "50%", background: "#EFF6FF", color: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem", fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* Lark 会议链接 */}
            {isOnline && (
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#374151", marginBottom: "0.4rem" }}>Lark 会议链接</div>
                {booking.larkMeetingUrl ? (
                  <a href={booking.larkMeetingUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.82rem", color: "#2563EB", textDecoration: "none", padding: "0.4rem 0.75rem", background: "#EFF6FF", borderRadius: "0.5rem", border: "1px solid #BFDBFE" }}>
                    <Video size={13} /> 点击加入 Lark 会议 <ExternalLink size={11} />
                  </a>
                ) : (
                  <div style={{ fontSize: "0.82rem", color: "#6B7280", padding: "0.4rem 0.75rem", background: "#F9FAFB", borderRadius: "0.5rem", border: "1px solid #E5E7EB" }}>
                    <AlertCircle size={13} style={{ display: "inline", marginRight: "0.3rem", color: "#D97706" }} />
                    会议链接将在辅导时间确认后在学员页面通知
                  </div>
                )}
              </div>
            )}
            {/* 已提交面试稿 */}
            {booking.scriptContent && (
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#374151", marginBottom: "0.4rem" }}>已提交的面试稿</div>
                <div style={{ fontSize: "0.82rem", color: "#374151", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "0.5rem", padding: "0.75rem", maxHeight: "8rem", overflowY: "auto", lineHeight: 1.6, whiteSpace: "pre-wrap" as const }}>
                  {booking.scriptContent}
                </div>
              </div>
            )}
            {/* 机构回复 */}
            {booking.adminReply && (
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#374151", marginBottom: "0.4rem" }}>机构回复</div>
                <div style={{ fontSize: "0.82rem", color: "#374151", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "0.5rem", padding: "0.75rem", lineHeight: 1.6, whiteSpace: "pre-wrap" as const }}>
                  {booking.adminReply}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 志望理由书卡片 ───────────────────────────────────────────────────────────
type Writing = {
  id: number; name: string; wechat: string; phone: string;
  university: string; faculty: string; serviceType?: string | null;
  deadline?: string | null; essayContent?: string | null;
  adminNotes?: string | null; adminReply?: string | null; status: string; isPaid?: number | boolean | null;
  notes?: string | null;
  deliveryStatus?: string | null;
  createdAt: Date | string;
};

function WritingCard({ writing }: { writing: Writing }) {
  const [expanded, setExpanded] = useState(false);
  // 优先使用 deliveryStatus（志望理由书交付状态），回退到 status（面试预约状态）
  const statusKey = writing.deliveryStatus ?? writing.status;
  const status = STATUS_CONFIG[statusKey] ?? STATUS_CONFIG.pending;
  const days = writing.deadline ? daysUntil(writing.deadline) : null;

  return (
    <div style={{ background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: "0.875rem", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
      <div style={{ padding: "1rem 1.25rem", display: "flex", alignItems: "flex-start", gap: "0.875rem" }}>
        <div style={{ width: "2rem", height: "2rem", borderRadius: "0.5rem", background: "#FFFBEB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <FileText size={14} style={{ color: "#D97706" }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" as const }}>
            <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#111827" }}>{writing.university} · {writing.faculty}</span>
            <span style={{ fontSize: "0.72rem", padding: "0.15rem 0.5rem", borderRadius: "999px", background: status.bg, color: status.color, border: `1px solid ${status.border}`, fontWeight: 600 }}>{status.label}</span>
            {writing.serviceType === "urgent" && (
              <span style={{ fontSize: "0.72rem", padding: "0.15rem 0.5rem", borderRadius: "999px", background: "#FEF2F2", color: "#DC2626", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.2rem" }}>
                <Zap size={10} />加急
              </span>
            )}
            {writing.serviceType === "normal" && writing.deliveryStatus === "in_progress" && (
              <span style={{ fontSize: "0.72rem", padding: "0.15rem 0.5rem", borderRadius: "999px", background: "#F0FDF4", color: "#166534", fontWeight: 600 }}>
                7工作日内交付
              </span>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.3rem" }}>
            <span style={{ fontSize: "0.78rem", color: "#6B7280" }}>提交于 {formatDate(writing.createdAt)}</span>
            {writing.deadline && <CountdownBadge date={writing.deadline} />}
          </div>
        </div>
        <button onClick={() => setExpanded(!expanded)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF", padding: "0.25rem", flexShrink: 0 }}>
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>
      {expanded && (
        <div style={{ padding: "0 1.25rem 1.25rem", borderTop: "1px solid #F3F4F6" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", paddingTop: "1rem" }}>
            {writing.deadline && (
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.82rem" }}>
                <Calendar size={13} style={{ color: "#6B7280" }} />
                <span style={{ color: "#374151" }}>出愿截止：{formatDate(writing.deadline)}</span>
                {days !== null && days >= 0 && days <= 14 && (
                  <span style={{ color: days <= 7 ? "#DC2626" : "#D97706", fontWeight: 600 }}>（还剩 {days} 天）</span>
                )}
              </div>
            )}
            {writing.essayContent && (
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#374151", marginBottom: "0.4rem" }}>已提交的志望理由书</div>
                <div style={{ fontSize: "0.82rem", color: "#374151", background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: "0.5rem", padding: "0.75rem", maxHeight: "8rem", overflowY: "auto", lineHeight: 1.6, whiteSpace: "pre-wrap" as const }}>
                  {writing.essayContent}
                </div>
              </div>
            )}
            {writing.adminReply && (
              <div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#374151", marginBottom: "0.4rem" }}>机构回复</div>
                <div style={{ fontSize: "0.82rem", color: "#374151", background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: "0.5rem", padding: "0.75rem", lineHeight: 1.6, whiteSpace: "pre-wrap" as const }}>
                  {writing.adminReply}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 学校进度卡片（出愿进度 Tab 用）─────────────────────────────────────────
type School = { id: number; wechat: string; name: string; university: string; faculty: string; notes?: string | null; manualDeadlineDate?: string | null; manualInterviewDate?: string | null; reminderEnabled?: number | boolean | null };

function SchoolProgressCard({ school, onRemove, admissionEvents }: { school: School; onRemove: (id: number) => void; admissionEvents: AdmissionEvent[] }) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"schedule" | "checklist" | "writing" | "interview">("schedule");
  const [reminderOn, setReminderOn] = useState<boolean>(!!(school.reminderEnabled));
  const queryInput = useMemo(() => ({ university: school.university, faculty: school.faculty }), [school.university, school.faculty]);
  const { data: checklistData, refetch: refetchChecklist } = trpc.student.checklistProgress.useQuery(queryInput, { enabled: expanded && activeTab === "checklist" });
  const toggleCheckMutation = trpc.student.toggleChecklist.useMutation({ onSuccess: () => refetchChecklist() });
  const toggleReminderMutation = trpc.student.toggleReminder.useMutation({
    onSuccess: (data) => {
      setReminderOn(data.enabled);
      toast.success(data.enabled ? "提醒已开启" : "提醒已关闭");
    }
  });
  const admissionInfo = admissionEvents.find(e => e.university === school.university);
  const nextDeadline = getNextDeadline(admissionInfo, school.faculty);
  const deadlineDate = school.manualDeadlineDate || getApplicationDeadline(admissionInfo);
  const interviewDate = school.manualInterviewDate || getInterviewDate(admissionInfo, school.faculty);
  const deadlineDays = daysUntil(deadlineDate ?? "");
  const interviewDays = daysUntil(interviewDate ?? "");
  const deadlineCfg = getUrgencyConfig(deadlineDays);
  const interviewCfg = getUrgencyConfig(interviewDays);
  const checkedItems: string[] = checklistData?.checkedItems ?? [];
  const checkedCount = ALL_CHECKLIST_ITEMS.filter(i => checkedItems.includes(i.id)).length;
  const totalItems = ALL_CHECKLIST_ITEMS.length;
  const { data: writingData } = trpc.student.writingProgress.useQuery(queryInput, { enabled: expanded && activeTab === "writing" });
  const { data: interviewData } = trpc.student.interviewProgress.useQuery(queryInput, { enabled: expanded && activeTab === "interview" });
  const tabs = [
    { key: "schedule" as const, label: "出愿时间表", icon: Calendar },
    { key: "checklist" as const, label: `出愿清单${expanded && activeTab === "checklist" ? ` ${checkedCount}/${totalItems}` : ""}`, icon: ClipboardList },
    { key: "writing" as const, label: "志望理由书", icon: FileText },
    { key: "interview" as const, label: "面试辅导", icon: MessageSquare },
  ];

  return (
    <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", borderRadius: "0.875rem", overflow: "hidden" }}>
      {/* 卡片头部 */}
      <div
        style={{ padding: "1.25rem 1.5rem", cursor: "pointer", display: "flex", alignItems: "flex-start", gap: "1rem" }}
        onClick={() => setExpanded(!expanded)}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" as const }}>
            <span style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
              {school.university}
            </span>
            <span style={{ fontSize: "0.78rem", color: "var(--gray-400)", fontWeight: 500 }}>
              {school.faculty}
            </span>
            {school.notes && (
              <span style={{ fontSize: "0.72rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "var(--gray-100)", color: "var(--gray-500)", fontWeight: 500 }}>
                {school.notes}
              </span>
            )}
          </div>
          <div style={{ marginTop: "0.65rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "0.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.45rem 0.65rem", borderRadius: "0.625rem", background: deadlineDate ? deadlineCfg.bg : "var(--gray-50)", border: `1px solid ${deadlineDate ? deadlineCfg.border : "var(--gray-200)"}` }}>
              <Calendar size={12} style={{ color: deadlineDate ? deadlineCfg.text : "var(--gray-400)", flexShrink: 0 }} />
              <span style={{ fontSize: "0.76rem", color: "var(--gray-500)", fontWeight: 700, whiteSpace: "nowrap" }}>出愿截止</span>
              <span style={{ fontSize: "0.76rem", color: deadlineDate ? deadlineCfg.text : "var(--gray-400)", fontWeight: deadlineDate ? 700 : 500, marginLeft: "auto" }}>{formatDateStatus(deadlineDate)}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.45rem 0.65rem", borderRadius: "0.625rem", background: interviewDate ? interviewCfg.bg : "var(--gray-50)", border: `1px solid ${interviewDate ? interviewCfg.border : "var(--gray-200)"}` }}>
              <MessageSquare size={12} style={{ color: interviewDate ? interviewCfg.text : "var(--gray-400)", flexShrink: 0 }} />
              <span style={{ fontSize: "0.76rem", color: "var(--gray-500)", fontWeight: 700, whiteSpace: "nowrap" }}>面试日期</span>
              <span style={{ fontSize: "0.76rem", color: interviewDate ? interviewCfg.text : "var(--gray-400)", fontWeight: interviewDate ? 700 : 500, marginLeft: "auto" }}>{formatDateStatus(interviewDate)}</span>
            </div>
          </div>
          {nextDeadline && (
            <div style={{ marginTop: "0.4rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Clock size={11} style={{ color: nextDeadline.days <= 7 ? "var(--red)" : nextDeadline.days <= 30 ? "#D97706" : "var(--gray-400)" }} />
              <span style={{ fontSize: "0.78rem", color: nextDeadline.days <= 7 ? "var(--red)" : nextDeadline.days <= 30 ? "#D97706" : "var(--gray-400)", fontWeight: nextDeadline.days <= 30 ? 600 : 400 }}>
                {nextDeadline.label}：{nextDeadline.days === 0 ? "今日截止" : `还剩 ${nextDeadline.days} 天（${nextDeadline.value}）`}
              </span>
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <button
            onClick={(e) => { e.stopPropagation(); toggleReminderMutation.mutate({ id: school.id, university: school.university, faculty: school.faculty, enabled: !reminderOn, origin: window.location.origin }); }}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "0.25rem", color: reminderOn ? "var(--blue)" : "var(--gray-300)" }}
            title={reminderOn ? "关闭提醒" : "开启提醒"}
          >
            {reminderOn ? <Bell size={15} /> : <BellOff size={15} />}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onRemove(school.id); }}
            style={{ background: "none", border: "none", cursor: "pointer", padding: "0.25rem", color: "var(--gray-300)" }}
          >
            <Trash2 size={14} />
          </button>
          {expanded ? <ChevronUp size={16} style={{ color: "var(--gray-400)" }} /> : <ChevronDown size={16} style={{ color: "var(--gray-400)" }} />}
        </div>
      </div>
      {/* 展开内容 */}
      {expanded && (
        <div style={{ borderTop: "1px solid var(--gray-100)" }}>
          {/* Tab 切换 */}
          <div style={{ display: "flex", borderBottom: "1px solid var(--gray-100)", background: "var(--gray-50)" }}>
            {tabs.map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{ flex: 1, padding: "0.65rem 0.5rem", fontSize: "0.78rem", fontWeight: active ? 700 : 400, color: active ? "var(--blue)" : "var(--gray-400)", background: active ? "var(--white)" : "none", border: "none", borderBottom: active ? "2px solid var(--blue)" : "2px solid transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem", transition: "all 0.15s ease" }}>
                  <Icon size={12} />{tab.label}
                </button>
              );
            })}
          </div>
          <div style={{ padding: "1.25rem 1.5rem" }}>
            {/* 出愿时间表 */}
            {activeTab === "schedule" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {admissionInfo ? (
                  <>
                    {nextDeadline && nextDeadline.days <= 30 && (
                      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.65rem 1rem", borderRadius: "0.75rem", background: nextDeadline.days <= 7 ? "var(--red-soft)" : "#FFFBEB", border: `1px solid ${nextDeadline.days <= 7 ? "rgba(232,0,45,0.2)" : "rgba(217,119,6,0.2)"}`, color: nextDeadline.days <= 7 ? "var(--red)" : "#D97706", fontSize: "0.82rem", fontWeight: 600 }}>
                        <AlertTriangle size={14} style={{ flexShrink: 0 }} />
                        <span>{nextDeadline.days === 0 ? `【今日截止】${nextDeadline.label} 今天到期，请立即处理！` : nextDeadline.days <= 7 ? `【紧急】${nextDeadline.label} 还剩 ${nextDeadline.days} 天（${nextDeadline.value}），请尽快完成！` : `【提醒】${nextDeadline.label} 还剩 ${nextDeadline.days} 天（${nextDeadline.value}），请注意安排时间。`}</span>
                      </div>
                    )}
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {extractKeyDates(admissionInfo, school.faculty).map((d, i) => {
                        const days = daysUntil(d.value);
                        const cfg = getUrgencyConfig(days);
                        return (
                          <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.6rem 0.875rem", borderRadius: "0.625rem", background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: cfg.text, flexShrink: 0 }} />
                            <span style={{ flex: 1, fontSize: "0.82rem", color: "var(--gray-700)" }}>{d.label}</span>
                            <span style={{ fontSize: "0.82rem", fontWeight: 600, color: cfg.text, fontFamily: "'IBM Plex Mono', monospace" }}>{d.value}</span>
                            {cfg.label && <span style={{ fontSize: "0.72rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "rgba(255,255,255,0.7)", color: cfg.text, fontWeight: 600 }}>{cfg.label}</span>}
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--gray-300)" }}>
                    <Calendar size={28} style={{ margin: "0 auto 0.5rem", opacity: 0.3 }} />
                    <p style={{ fontSize: "0.85rem" }}>暂无该大学的时间表数据</p>
                  </div>
                )}
              </div>
            )}
            {/* 出愿清单 */}
            {activeTab === "checklist" && (
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gray-700)" }}>出愿清单进度</span>
                  <span style={{ fontSize: "0.78rem", color: checkedCount === totalItems ? "#16A34A" : "var(--gray-400)" }}>{checkedCount} / {totalItems} 项已完成</span>
                </div>
                <div style={{ height: "4px", background: "var(--gray-100)", borderRadius: "999px", marginBottom: "1.25rem", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${(checkedCount / totalItems) * 100}%`, background: checkedCount === totalItems ? "#16A34A" : "var(--blue)", borderRadius: "999px", transition: "width 0.3s ease" }} />
                </div>
                {CHECKLIST_SECTIONS.map(section => (
                  <div key={section.id} style={{ marginBottom: "1rem" }}>
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--gray-400)", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>
                      {section.phase} · {section.title}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                      {section.items.map(item => {
                        const checked = checkedItems.includes(item.id);
                        return (
                          <div key={item.id} onClick={() => toggleCheckMutation.mutate({ ...queryInput, itemKey: item.id, checked: !checked })} style={{ display: "flex", alignItems: "center", gap: "0.625rem", padding: "0.5rem 0.625rem", borderRadius: "0.5rem", cursor: "pointer", background: checked ? "var(--blue-soft)" : "var(--gray-50)", transition: "background 0.15s" }}>
                            {checked ? <CheckCircle2 size={14} style={{ color: "var(--blue)", flexShrink: 0 }} /> : <Circle size={14} style={{ color: "var(--gray-300)", flexShrink: 0 }} />}
                            <span style={{ fontSize: "0.82rem", color: checked ? "var(--blue)" : "var(--gray-700)", textDecoration: checked ? "line-through" : "none", opacity: checked ? 0.7 : 1 }}>{item.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {/* 志望理由书进度 */}
            {activeTab === "writing" && (
              <div>
                {writingData && writingData.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {writingData.map((w: { id: number; status: string; deliveryStatus?: string | null; serviceType?: string | null; createdAt: Date | string; adminReply?: string | null; deadline?: string | null }) => {
                      const st = STATUS_CONFIG[w.deliveryStatus ?? w.status] ?? STATUS_CONFIG.pending;
                      return (
                        <div key={w.id} style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem", background: "var(--gray-50)", border: "1px solid var(--gray-200)" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" as const }}>
                            <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--gray-700)" }}>
                              {w.serviceType === "urgent" ? "加急修改" : "普通修改"}
                            </span>
                            <span style={{ fontSize: "0.72rem", padding: "0.1rem 0.45rem", borderRadius: "999px", background: st.bg, color: st.color, border: `1px solid ${st.border}`, fontWeight: 600 }}>{st.label}</span>
                            <span style={{ fontSize: "0.72rem", color: "var(--gray-400)", marginLeft: "auto" }}>{formatDate(w.createdAt)}</span>
                          </div>
                          {w.adminReply && (
                            <div style={{ marginTop: "0.625rem", padding: "0.5rem 0.75rem", borderRadius: "0.5rem", background: "#F0FDF4", border: "1px solid #BBF7D0", fontSize: "0.8rem", color: "#166534", lineHeight: 1.5 }}>
                              {w.adminReply}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--gray-300)" }}>
                    <FileText size={28} style={{ margin: "0 auto 0.5rem", opacity: 0.3 }} />
                    <p style={{ fontSize: "0.85rem" }}>暂无志望理由书修改记录</p>
                  </div>
                )}
              </div>
            )}
            {/* 面试辅导进度 */}
            {activeTab === "interview" && (
              <div>
                {interviewData && interviewData.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {interviewData.map((iv: { id: number; status: string; serviceType: string; interviewMode?: string | null; availableTimes?: string | null; larkMeetingUrl?: string | null; adminReply?: string | null; createdAt: Date | string }) => {
                      const st = STATUS_CONFIG[iv.status] ?? STATUS_CONFIG.pending;
                      const isOnline = iv.interviewMode === "online";
                      const times: string[] = (() => { try { return JSON.parse(iv.availableTimes ?? "[]"); } catch { return []; } })();
                      return (
                        <div key={iv.id} style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem", background: "var(--gray-50)", border: "1px solid var(--gray-200)" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" as const }}>
                            <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--gray-700)" }}>
                              {iv.serviceType === "script" ? "面试稿梳理" : "模拟面试"}
                            </span>
                            <span style={{ fontSize: "0.72rem", padding: "0.1rem 0.45rem", borderRadius: "999px", background: st.bg, color: st.color, border: `1px solid ${st.border}`, fontWeight: 600 }}>{st.label}</span>
                            <span style={{ fontSize: "0.72rem", padding: "0.1rem 0.45rem", borderRadius: "999px", background: isOnline ? "#EFF6FF" : "#F0FDF4", color: isOnline ? "#1D4ED8" : "#166534", fontWeight: 600 }}>{isOnline ? "线上" : "线下"}</span>
                            <span style={{ fontSize: "0.72rem", color: "var(--gray-400)", marginLeft: "auto" }}>{formatDate(iv.createdAt)}</span>
                          </div>
                          {times.length > 0 && (
                            <div style={{ marginTop: "0.5rem", fontSize: "0.78rem", color: "var(--gray-500)" }}>
                              可用时间：{times.slice(0, 2).join(" / ")}{times.length > 2 ? ` 等${times.length}个` : ""}
                            </div>
                          )}
                          {isOnline && (
                            <div style={{ marginTop: "0.5rem" }}>
                              {iv.larkMeetingUrl ? (
                                <a href={iv.larkMeetingUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", fontSize: "0.78rem", color: "#2563EB" }}>
                                  <Video size={12} /> 加入 Lark 会议 <ExternalLink size={10} />
                                </a>
                              ) : (
                                <span style={{ fontSize: "0.78rem", color: "#D97706" }}>
                                  <AlertCircle size={11} style={{ display: "inline", marginRight: "0.25rem" }} />
                                  会议链接待发送
                                </span>
                              )}
                            </div>
                          )}
                          {iv.adminReply && (
                            <div style={{ marginTop: "0.625rem", padding: "0.5rem 0.75rem", borderRadius: "0.5rem", background: "#F0FDF4", border: "1px solid #BBF7D0", fontSize: "0.8rem", color: "#166534", lineHeight: 1.5 }}>
                              {iv.adminReply}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--gray-300)" }}>
                    <MessageSquare size={28} style={{ margin: "0 auto 0.5rem", opacity: 0.3 }} />
                    <p style={{ fontSize: "0.85rem" }}>暂无面试辅导记录</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 添加学校弹窗 ─────────────────────────────────────────────────────────────
function AddSchoolModal({ wechat, name, onClose, onSuccess, admissionEvents }: { wechat: string; name: string; onClose: () => void; onSuccess: () => void; admissionEvents: AdmissionEvent[] }) {
  const [university, setUniversity] = useState("");
  const [faculty, setFaculty] = useState("");
  const [notes, setNotes] = useState("");
  const [manualDeadlineDate, setManualDeadlineDate] = useState("");
  const [manualInterviewDate, setManualInterviewDate] = useState("");
  const [error, setError] = useState("");
  const bindMutation = trpc.student.bindSchool.useMutation({
    onSuccess: () => { onSuccess(); onClose(); toast.success("学校添加成功！"); },
    onError: (e) => setError(e.message),
  });
  const universityList = useMemo(() => Array.from(new Set(admissionEvents.map(e => e.university))).sort(), []);
  const admissionInfo = useMemo(() => admissionEvents.find(e => e.university === university), [university]);
  const facultyList = useMemo<FacultySchedule[]>(() => admissionInfo?.faculties ?? [], [admissionInfo]);
  const autoDeadlineDate = useMemo(() => getApplicationDeadline(admissionInfo), [admissionInfo]);
  const autoInterviewDate = useMemo(() => getInterviewDate(admissionInfo, faculty), [admissionInfo, faculty]);
  const handleSubmit = () => {
    if (!university || !faculty) { setError("请选择大学和学部"); return; }
    bindMutation.mutate({
      wechat,
      name,
      university,
      faculty,
      notes,
      manualDeadlineDate: autoDeadlineDate ? undefined : manualDeadlineDate || undefined,
      manualInterviewDate: autoInterviewDate ? undefined : manualInterviewDate || undefined,
    });
  };
  const selectStyle: React.CSSProperties = { width: "100%", padding: "0.6rem 0.75rem", fontSize: "0.88rem", border: "1px solid var(--gray-200)", borderRadius: "0.75rem", background: "var(--white)", color: "var(--gray-900)", outline: "none" };
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.4)", padding: "1rem" }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{ background: "var(--white)", borderRadius: "1rem", padding: "1.5rem", width: "100%", maxWidth: "440px", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)" }}>添加出愿学校</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--gray-400)" }}><X size={18} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>志望大学 *</label>
            <select value={university} onChange={e => { setUniversity(e.target.value); setFaculty(""); setManualDeadlineDate(""); setManualInterviewDate(""); }} style={selectStyle}>
              <option value="">请选择大学</option>
              {universityList.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>志望学部 *</label>
            <select value={faculty} onChange={e => { setFaculty(e.target.value); setManualInterviewDate(""); }} style={{ ...selectStyle, opacity: !university ? 0.5 : 1 }} disabled={!university}>
              <option value="">请选择学部</option>
              {facultyList.map(f => <option key={f.faculty} value={f.faculty}>{f.faculty}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>出愿截止日（可选）</label>
            <input type="date" value={autoDeadlineDate ?? manualDeadlineDate} onChange={e => setManualDeadlineDate(e.target.value)} disabled={!!autoDeadlineDate} style={{ ...selectStyle, background: autoDeadlineDate ? "var(--gray-50)" : "var(--white)", color: autoDeadlineDate ? "var(--gray-500)" : "var(--gray-900)" }} />
            <p style={{ marginTop: "0.3rem", fontSize: "0.72rem", color: autoDeadlineDate ? "var(--blue)" : "var(--gray-400)" }}>{autoDeadlineDate ? "已从数据库自动填入" : "数据库无匹配出愿截止日时，可在此手动选择"}</p>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>面试日期（可选）</label>
            <input type="date" value={autoInterviewDate ?? manualInterviewDate} onChange={e => setManualInterviewDate(e.target.value)} disabled={!!autoInterviewDate} style={{ ...selectStyle, background: autoInterviewDate ? "var(--gray-50)" : "var(--white)", color: autoInterviewDate ? "var(--gray-500)" : "var(--gray-900)" }} />
            <p style={{ marginTop: "0.3rem", fontSize: "0.72rem", color: autoInterviewDate ? "var(--blue)" : "var(--gray-400)" }}>{autoInterviewDate ? "已从数据库自动填入" : "数据库无匹配面试日期时，可在此手动选择"}</p>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>备注（可选）</label>
            <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="如：第一志愿、保底校等" style={selectStyle} />
          </div>
          {error && <p style={{ fontSize: "0.82rem", color: "var(--red)", fontWeight: 600 }}>{error}</p>}
          <button onClick={handleSubmit} disabled={bindMutation.isPending} style={{ padding: "0.75rem", background: "var(--blue)", color: "#fff", border: "none", borderRadius: "0.75rem", fontSize: "0.9rem", fontWeight: 700, cursor: bindMutation.isPending ? "not-allowed" : "pointer", opacity: bindMutation.isPending ? 0.6 : 1 }}>
            {bindMutation.isPending ? "添加中..." : "确认添加"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── 主页面 ───────────────────────────────────────────────────────────────────
export default function MyServices() {
  const { admissionEvents } = useAdmissionScheduleData();
  const { user, loading: authLoading, isAuthenticated } = useAuth({ redirectOnUnauthenticated: true });
  const [wechat, setWechat] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(true);
  const [mainTab, setMainTab] = useState<"progress" | "bookings">("progress");
  const [showAddModal, setShowAddModal] = useState(false);

  const { data: schools, refetch: refetchSchools, isLoading: schoolsLoading } = trpc.student.listSchools.useQuery({}, { enabled: isAuthenticated });
  const { data: bookingsData, isLoading: bookingsLoading, error: bookingsError } = trpc.student.myBookings.useQuery({}, { enabled: isAuthenticated && mainTab === "bookings" });
  const removeMutation = trpc.student.removeSchool.useMutation({ onSuccess: () => refetchSchools() });
  const handleSearch = () => setSubmitted(true);
  const handleRemove = useCallback((id: number) => {
    if (confirm("确认删除该学校绑定？")) removeMutation.mutate({ id });
  }, [removeMutation]);

  const interviewData: Booking[] = bookingsData?.interviews ?? [];
  const writingData: Writing[] = bookingsData?.writings ?? [];
  const totalCount = interviewData.length + writingData.length;
  const doneCount = interviewData.filter(b => b.status === "done").length + writingData.filter(w => (w.deliveryStatus ?? w.status) === "delivered" || w.status === "done").length;

  const inputStyle: React.CSSProperties = { width: "100%", padding: "0.65rem 0.75rem", fontSize: "0.9rem", border: "1px solid var(--gray-200)", borderRadius: "0.75rem", background: "var(--white)", color: "var(--gray-900)", outline: "none" };

  return (
    <div style={{ minHeight: "100vh", background: "var(--gray-50)" }}>
      <style>{`@keyframes pulse-urgent { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }`}</style>
      {/* 页头 */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--gray-200)" }}>
        <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)" }} />
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "2.5rem 1.5rem 2rem" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--blue-soft)", flexShrink: 0 }}>
              <LayoutDashboard size={20} style={{ color: "var(--blue)" }} />
            </div>
            <div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", color: "var(--gray-300)", letterSpacing: "0.1em", marginBottom: "0.25rem" }}>MY SERVICES</div>
              <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--gray-900)", letterSpacing: "-0.03em", marginBottom: "0.35rem" }}>我的服务</h1>
              <p style={{ fontSize: "0.88rem", color: "var(--gray-400)", lineHeight: 1.7 }}>
                系统将根据当前登录账号自动展示出愿进度追踪及已提交的面试辅导、志望理由书修改预约记录。
              </p>
            </div>
          </div>
        </div>
      </div>

      <main style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* 登录账号信息区 */}
        <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", borderRadius: "0.875rem", padding: "1.5rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "0.75rem", alignItems: "flex-end" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>当前登录账号</label>
              <input type="text" value={user?.name || user?.openId || ""} readOnly placeholder="登录后自动识别" style={{ ...inputStyle, background: "var(--gray-50)", color: "var(--gray-500)" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>姓名（添加学校时使用）</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="请输入您的姓名" style={inputStyle} />
            </div>
            <button onClick={handleSearch} disabled={authLoading || !isAuthenticated} style={{ padding: "0.65rem 1.25rem", background: isAuthenticated ? "var(--blue)" : "var(--gray-200)", color: isAuthenticated ? "#fff" : "var(--gray-400)", border: "none", borderRadius: "0.75rem", fontSize: "0.88rem", fontWeight: 700, cursor: isAuthenticated ? "pointer" : "not-allowed", whiteSpace: "nowrap" as const }}>
              刷新
            </button>
          </div>
        </div>

        {/* 最新通知区域 */}
        {submitted && bookingsData && (() => {
          // 聚合所有需要展示的通知
          type NoticeItem = {
            id: string;
            type: "lark" | "writing_delivered" | "writing_progress" | "interview_confirmed" | "payment_pending" | "payment_review";
            title: string;
            desc: string;
            url?: string;
            color: string;
            bg: string;
            border: string;
            icon: "video" | "check" | "clock" | "alert" | "file";
          };
          const notices: NoticeItem[] = [];
          // 面试辅导通知
          for (const iv of (bookingsData.interviews ?? [])) {
            const label = `${iv.university} · ${iv.faculty}`;
            if (iv.larkMeetingUrl && iv.status !== "done") {
              notices.push({
                id: `lark-${iv.id}`,
                type: "lark",
                title: "Lark 会议链接已就绪",
                desc: `${label} — 辅导团队已安排视频会议，点击右侧按钮加入`,
                url: iv.larkMeetingUrl,
                color: "#1D4ED8", bg: "#EFF6FF", border: "#BFDBFE",
                icon: "video",
              });
            }
            if (iv.status === "done") {
              notices.push({
                id: `iv-done-${iv.id}`,
                type: "interview_confirmed",
                title: "面试辅导已完成",
                desc: `${label} — 辅导已结束，如有疑问请联系客服`,
                color: "#166534", bg: "#F0FDF4", border: "#BBF7D0",
                icon: "check",
              });
            } else if (iv.status === "reviewing") {
              notices.push({
                id: `iv-reviewing-${iv.id}`,
                type: "interview_confirmed",
                title: "面试辅导时间已确认",
                desc: `${label} — 辅导团队正在处理您的预约，请留意学员页面更新`,
                color: "#1D4ED8", bg: "#EFF6FF", border: "#BFDBFE",
                icon: "clock",
              });
            }
          }
          // 志望理由书通知
          for (const wr of (bookingsData.writings ?? [])) {
            const label = `${wr.university} · ${wr.faculty}`;
            const wrStatus = (wr.deliveryStatus ?? wr.status) as string;
            if (wrStatus === "delivered") {
              notices.push({
                id: `wr-delivered-${wr.id}`,
                type: "writing_delivered",
                title: "志望理由书修改已交付",
                desc: `${label} — 文书团队已完成修改，请查收`,
                color: "#166534", bg: "#F0FDF4", border: "#BBF7D0",
                icon: "check",
              });
            } else if (wrStatus === "in_progress") {
              notices.push({
                id: `wr-inprogress-${wr.id}`,
                type: "writing_progress",
                title: "志望理由书修改进行中",
                desc: `${label} — 文书团队正在修改中，${wr.serviceType === "urgent" ? "3" : "7"} 个工作日内交付`,
                color: "#1D4ED8", bg: "#EFF6FF", border: "#BFDBFE",
                icon: "file",
              });
            } else if (wrStatus === "pending_review") {
              notices.push({
                id: `wr-review-${wr.id}`,
                type: "payment_review",
                title: "加急付款审核中",
                desc: `${label} — 付款截图已提交，等待文书团队审核确认`,
                color: "#D97706", bg: "#FFFBEB", border: "#FCD34D",
                icon: "clock",
              });
            } else if (wrStatus === "approved") {
              notices.push({
                id: `wr-approved-${wr.id}`,
                type: "writing_progress",
                title: "加急付款已审核通过",
                desc: `${label} — 文书团队即将开始修改，3 个工作日内交付`,
                color: "#0891B2", bg: "#ECFDF5", border: "#A7F3D0",
                icon: "check",
              });
            }
          }
          if (notices.length === 0) return null;
          return (
            <div style={{ marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                <Bell size={15} style={{ color: "var(--blue)" }} />
                <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--gray-800)" }}>最新通知</span>
                <span style={{ fontSize: "0.72rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "var(--red)", color: "#fff", fontWeight: 700 }}>{notices.length}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {notices.map(n => (
                  <div key={n.id} style={{ display: "flex", alignItems: "center", gap: "0.875rem", padding: "0.875rem 1rem", borderRadius: "0.875rem", background: n.bg, border: `1px solid ${n.border}`, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                    <div style={{ width: "2rem", height: "2rem", borderRadius: "0.5rem", background: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {n.icon === "video" && <Video size={14} style={{ color: n.color }} />}
                      {n.icon === "check" && <CheckCircle size={14} style={{ color: n.color }} />}
                      {n.icon === "clock" && <Clock size={14} style={{ color: n.color }} />}
                      {n.icon === "alert" && <AlertTriangle size={14} style={{ color: n.color }} />}
                      {n.icon === "file" && <FileText size={14} style={{ color: n.color }} />}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "0.85rem", fontWeight: 700, color: n.color, marginBottom: "0.15rem" }}>{n.title}</div>
                      <div style={{ fontSize: "0.78rem", color: n.color, opacity: 0.8, lineHeight: 1.5 }}>{n.desc}</div>
                    </div>
                    {n.url && (
                      <a href={n.url} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", padding: "0.4rem 0.875rem", borderRadius: "0.5rem", background: n.color, color: "#fff", fontSize: "0.78rem", fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0 }}>
                        <Video size={12} /> 加入会议
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
        {/* 主 Tab 切换 */}
        {submitted && (
          <>
            <div style={{ display: "flex", background: "var(--white)", border: "1px solid var(--gray-200)", borderRadius: "0.875rem", padding: "0.25rem", marginBottom: "1.5rem", gap: "0.25rem" }}>
              {[
                { key: "progress" as const, label: "出愿进度", icon: BookOpen, desc: "出愿时间表 · 出愿清单 · 服务进度" },
                { key: "bookings" as const, label: "我的预约", icon: ClipboardList, desc: "面试辅导 · 志望理由书修改" },
              ].map(({ key, label, icon: Icon, desc }) => (
                <button key={key} onClick={() => setMainTab(key)} style={{ flex: 1, padding: "0.875rem 1rem", borderRadius: "0.625rem", border: "none", cursor: "pointer", background: mainTab === key ? "var(--blue)" : "transparent", color: mainTab === key ? "#fff" : "var(--gray-500)", transition: "all 0.2s ease", textAlign: "left" as const }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.2rem" }}>
                    <Icon size={15} />
                    <span style={{ fontSize: "0.9rem", fontWeight: 700 }}>{label}</span>
                  </div>
                  <div style={{ fontSize: "0.72rem", opacity: mainTab === key ? 0.85 : 0.6 }}>{desc}</div>
                </button>
              ))}
            </div>

            {/* 出愿进度 Tab */}
            {mainTab === "progress" && (
              <div>
                {submitted && schools && schools.length > 0 && (
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" as const, marginBottom: "1rem", padding: "0.65rem 1rem", background: "var(--white)", border: "1px solid var(--gray-200)", borderRadius: "0.75rem", fontSize: "0.72rem", color: "var(--gray-400)" }}>
                    <span style={{ fontWeight: 700, color: "var(--gray-600)" }}>倒计时说明：</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--red)", display: "inline-block" }} />≤7天 红色紧急</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#D97706", display: "inline-block" }} />≤30天 橙色提醒</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--blue)", display: "inline-block" }} />30天以上 蓝色正常</span>
                  </div>
                )}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                    <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
                      出愿学校列表
                      {schools && <span style={{ fontWeight: 400, color: "var(--gray-400)", marginLeft: "0.5rem", fontSize: "0.85rem" }}>共 {schools.length} 所</span>}
                    </h2>
                    <button onClick={() => { if (!name.trim()) { alert("请先填写姓名再添加学校"); return; } setShowAddModal(true); }} style={{ display: "flex", alignItems: "center", gap: "0.4rem", padding: "0.5rem 1rem", background: "var(--blue)", color: "#fff", border: "none", borderRadius: "0.75rem", fontSize: "0.85rem", fontWeight: 700, cursor: "pointer" }}>
                      <Plus size={14} />添加学校
                    </button>
                  </div>
                  {schoolsLoading ? (
                    <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--gray-300)" }}>加载中...</div>
                  ) : !schools || schools.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--gray-300)", border: "1px dashed var(--gray-200)", borderRadius: "0.75rem", background: "var(--white)" }}>
                      <BookOpen size={36} style={{ margin: "0 auto 0.75rem", opacity: 0.2 }} />
                      <p style={{ fontSize: "0.9rem", color: "var(--gray-400)" }}>暂无绑定学校</p>
                      <p style={{ fontSize: "0.82rem", marginTop: "0.35rem" }}>点击右上角「添加学校」开始绑定出愿学校</p>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {schools.map(school => (
                        <SchoolProgressCard key={school.id} school={school} onRemove={handleRemove} admissionEvents={admissionEvents} />
                      ))}
                    </div>
                  )}
                  <div style={{ marginTop: "1rem", padding: "1rem 1.25rem", borderRadius: "0.875rem", background: "var(--white)", border: "1px solid var(--gray-200)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                      <AlertTriangle size={14} style={{ color: "#D97706" }} />
                      <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--gray-800)" }}>服务规则说明</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", fontSize: "0.78rem", color: "var(--gray-500)", lineHeight: 1.6 }}>
                      <span>志望理由书普通修改：距出愿截止日 7 天内或已截止，无法提交。</span>
                      <span>志望理由书加急修改：距出愿截止日 3 天内或已截止，无法提交。</span>
                      <span>面试稿梳理 / 模拟面试：距面试日期 7 天内或已截止，无法提交。</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 我的预约 Tab */}
            {mainTab === "bookings" && (
              <div>
                {bookingsLoading && (
                  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "3rem 0", gap: "0.75rem", color: "#6B7280" }}>
                    <Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} />
                    <span style={{ fontSize: "0.9rem" }}>查询中…</span>
                  </div>
                )}
                {bookingsError && (
                  <div style={{ padding: "1rem 1.25rem", borderRadius: "0.75rem", background: "#FEF2F2", border: "1px solid #FECACA", color: "#991B1B", fontSize: "0.88rem" }}>
                    查询失败：{bookingsError.message}
                  </div>
                )}
                {!bookingsLoading && bookingsData && totalCount === 0 && (
                  <div style={{ textAlign: "center", padding: "3rem 0" }}>
                    <ClipboardList size={40} style={{ margin: "0 auto 1rem", color: "#D1D5DB" }} />
                    <p style={{ fontSize: "0.95rem", color: "#6B7280", margin: 0 }}>未找到微信号「{wechat}」的预约记录</p>
                    <p style={{ fontSize: "0.82rem", color: "#9CA3AF", marginTop: "0.4rem" }}>请确认微信号与提交时一致</p>
                  </div>
                )}
                {bookingsData && totalCount > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
                    {/* 统计卡片 */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.75rem" }}>
                      {[
                        { label: "全部预约", value: totalCount, icon: ClipboardList, color: "#2563EB", bg: "#EFF6FF" },
                        { label: "面试辅导", value: interviewData.length, icon: MessageSquare, color: "#7C3AED", bg: "#F5F3FF" },
                        { label: "志望理由书", value: writingData.length, icon: FileText, color: "#D97706", bg: "#FFFBEB" },
                        { label: "已完成", value: doneCount, icon: CheckCircle2, color: "#059669", bg: "#ECFDF5" },
                      ].map(({ label, value, icon: Icon, color, bg }) => (
                        <div key={label} style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem", background: "#FFFFFF", border: "1px solid #E5E7EB", display: "flex", alignItems: "center", gap: "0.625rem" }}>
                          <div style={{ width: "1.875rem", height: "1.875rem", borderRadius: "0.5rem", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <Icon size={14} style={{ color }} />
                          </div>
                          <div>
                            <div style={{ fontSize: "1.15rem", fontWeight: 800, color: "#111827", lineHeight: 1 }}>{value}</div>
                            <div style={{ fontSize: "0.68rem", color: "#9CA3AF", marginTop: "0.2rem" }}>{label}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* 面试辅导预约 */}
                    {interviewData.length > 0 && (
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.875rem" }}>
                          <div style={{ width: "1.75rem", height: "1.75rem", borderRadius: "0.5rem", background: "#F5F3FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <MessageSquare size={13} style={{ color: "#7C3AED" }} />
                          </div>
                          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#111827" }}>面试辅导预约</h3>
                          <span style={{ fontSize: "0.78rem", color: "#9CA3AF" }}>{interviewData.length} 条</span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                          {interviewData.map(b => <InterviewCard key={b.id} booking={b} />)}
                        </div>
                      </div>
                    )}
                    {/* 志望理由书预约 */}
                    {writingData.length > 0 && (
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.875rem" }}>
                          <div style={{ width: "1.75rem", height: "1.75rem", borderRadius: "0.5rem", background: "#FFFBEB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <FileText size={13} style={{ color: "#D97706" }} />
                          </div>
                          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#111827" }}>志望理由书修改申请</h3>
                          <span style={{ fontSize: "0.78rem", color: "#9CA3AF" }}>{writingData.length} 条</span>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                          {writingData.map(w => <WritingCard key={w.id} writing={w} />)}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {showAddModal && (
        <AddSchoolModal wechat={wechat} name={name} onClose={() => setShowAddModal(false)} onSuccess={() => refetchSchools()} admissionEvents={admissionEvents} />
      )}
    </div>
  );
}
