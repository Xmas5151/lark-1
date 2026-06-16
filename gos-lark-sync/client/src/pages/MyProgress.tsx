// 学员进度追踪 — Apple × Notion × Linear 浅色风格
// 学员通过微信号绑定出愿学校，查看出愿时间表、出愿清单、志望理由书进度、面试辅导进度

import { useState, useMemo, useCallback } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import {
  ChevronDown, ChevronUp, Plus, Trash2, CheckCircle2, Circle,
  FileText, Calendar, ClipboardList, MessageSquare, BookOpen, X,
  AlertTriangle, Clock, CheckCircle, Bell, BellOff
} from "lucide-react";
import type { AdmissionEvent } from "@/data/admissionSchedule";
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

// ─── 出愿清单数据 ──────────────────────────────────────────────────────────────

const CHECKLIST_SECTIONS = [
  { id: "identity", phase: "01", title: "身份证明材料", items: [
    { id: "passport", text: "护照复印件（个人信息页）" },
    { id: "photo", text: "证件照（3cm×4cm，白底，近6个月内）" },
    { id: "residence-card", text: "在留卡复印件（正反面）" },
  ]},
  { id: "academic", phase: "02", title: "学历证明材料", items: [
    { id: "diploma", text: "高中毕业证明（原件）" },
    { id: "transcript", text: "高中成绩证明（原件，全三年）" },
    { id: "enrollment-cert", text: "学信网英文版证明" },
    { id: "language-school-cert", text: "日本语学校在学/出勤率成绩证明" },
  ]},
  { id: "language", phase: "03", title: "语言成绩证明", items: [
    { id: "eju-score", text: "EJU 成绩通知书（原件PDF）" },
    { id: "jlpt-cert", text: "JLPT 合格证书（N1或N2）" },
    { id: "toefl", text: "TOEFL/IELTS/TOEIC 成绩" },
  ]},
  { id: "essay", phase: "04", title: "志望理由书", items: [
    { id: "statement", text: "志望理由书（志望理由書）" },
  ]},
  { id: "finance", phase: "05", title: "经济能力证明", items: [
    { id: "bank-statement", text: "银行存款证明（300万日元以上等值）" },
    { id: "guarantor-cert", text: "经费支付者证明书" },
    { id: "guarantor-bank", text: "保证人银行存款证明" },
  ]},
  { id: "application", phase: "06", title: "出愿手续材料", items: [
    { id: "application-form", text: "入学志愿书（入学願書）" },
    { id: "application-fee", text: "报名费支付（検定料）" },
    { id: "envelope", text: "出愿用大封筒（A4尺寸，书留·速达）" },
    { id: "recommendation", text: "推荐信（推薦状）" },
  ]},
  { id: "exam-day", phase: "07", title: "考试当日准备", items: [
    { id: "admit-card", text: "受験票（准考证）" },
    { id: "id-for-exam", text: "护照、在留卡原件" },
    { id: "pencil", text: "HB铅笔 + 橡皮 + 铅笔刀" },
    { id: "exam-venue", text: "考场地址确认 + 交通路线规划" },
  ]},
];

const ALL_CHECKLIST_ITEMS = CHECKLIST_SECTIONS.flatMap(s => s.items.map(i => ({ ...i, sectionTitle: s.title, phase: s.phase })));

// ─── 状态标签 ─────────────────────────────────────────────────────────────────

const STATUS_LABEL: Record<string, { text: string; color: string; bg: string }> = {
  pending:   { text: "待处理", color: "var(--gray-400)", bg: "var(--gray-50)" },
  reviewing: { text: "审核中", color: "#D97706", bg: "#FFFBEB" },
  done:      { text: "已完成", color: "#16A34A", bg: "#F0FDF4" },
};

// ─── 倒计时 Badge ─────────────────────────────────────────────────────────────

function CountdownBadge({ days, label }: { days: number; label: string }) {
  const cfg = getUrgencyConfig(days);
  const isCritical = days >= 0 && days <= 7;
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: "0.3rem",
        padding: "0.2rem 0.55rem", borderRadius: "999px",
        background: cfg.bg, color: cfg.text, border: `1px solid ${cfg.border}`,
        fontSize: "0.72rem", fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace",
        animation: isCritical ? "pulse-urgent 2s ease-in-out infinite" : "none",
      }}
    >
      {days < 0 ? <CheckCircle size={10} /> : isCritical ? <AlertTriangle size={10} /> : days <= 30 ? <Clock size={10} /> : <Calendar size={10} />}
      {label}：{cfg.label}
    </span>
  );
}

// ─── 日期行组件 ───────────────────────────────────────────────────────────────

function DateRow({ label, value, isDeadline = false }: { label: string; value: string; isDeadline?: boolean }) {
  const days = daysUntil(value);
  const cfg = getUrgencyConfig(days);
  const hasDate = !!value;
  const isExpired = days !== null && days < 0;
  const isCritical = days !== null && days >= 0 && days <= 7;
  const isWarning = days !== null && days > 7 && days <= 30;

  return (
    <div
      style={{
        padding: "0.75rem 1rem", borderRadius: "0.75rem", position: "relative", overflow: "hidden",
        background: !hasDate ? "var(--gray-50)" : isExpired ? "var(--gray-50)" : isCritical ? cfg.bg : isWarning ? cfg.bg : "var(--white)",
        border: `1px solid ${!hasDate ? "var(--gray-200)" : isExpired ? "var(--gray-200)" : isCritical ? cfg.border : isWarning ? cfg.border : "var(--gray-200)"}`,
      }}
    >
      {hasDate && (isCritical || isWarning) && (
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "3px", background: isCritical ? "var(--red)" : "#D97706", borderRadius: "3px 0 0 3px" }} />
      )}
      <div style={{ fontSize: "0.72rem", color: isExpired ? "var(--gray-300)" : "var(--gray-400)", marginBottom: "0.25rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
        {label}
        {isDeadline && hasDate && !isExpired && (
          <span style={{ fontSize: "0.65rem", padding: "0 0.3rem", background: "var(--gray-100)", borderRadius: "3px", color: "var(--gray-500)" }}>截止</span>
        )}
      </div>
      <div style={{
        fontWeight: 700, fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.88rem",
        color: isExpired ? "var(--gray-300)" : isCritical ? cfg.text : isWarning ? cfg.text : (hasDate ? "var(--gray-900)" : "var(--gray-300)"),
        textDecoration: isExpired ? "line-through" : "none",
      }}>
        {value || "—"}
      </div>
      {hasDate && days !== null && (
        <div style={{ marginTop: "0.2rem", fontSize: "0.7rem", color: cfg.text, fontFamily: "'IBM Plex Mono', monospace", fontWeight: isExpired ? 400 : 600 }}>
          {cfg.label}
        </div>
      )}
    </div>
  );
}

// ─── 学校进度卡片 ─────────────────────────────────────────────────────────────

function SchoolProgressCard({
  school, onRemove, admissionEvents,
}: {
  school: { id: number; university: string; faculty: string; notes?: string | null; reminderEnabled?: number | null };
  onRemove: (id: number) => void;
  admissionEvents: AdmissionEvent[];
}) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<"schedule" | "checklist" | "writing" | "interview">("schedule");
  const [reminderOn, setReminderOn] = useState<boolean>(!!(school.reminderEnabled));

  const queryInput = useMemo(() => ({ university: school.university, faculty: school.faculty }), [school.university, school.faculty]);

  const admissionInfo = useMemo<AdmissionEvent | undefined>(() => admissionEvents.find((e) => e.university === school.university), [admissionEvents, school.university]);
  const facultySchedule = useMemo(() => admissionInfo?.faculties.find(f => f.faculty === school.faculty), [admissionInfo, school.faculty]);
  const nextDeadline = useMemo(() => getNextDeadline(admissionInfo, school.faculty), [admissionInfo, school.faculty]);

  const { data: checklistData, refetch: refetchChecklist } = trpc.student.checklistProgress.useQuery(queryInput, { enabled: expanded && activeTab === "checklist" });
  const toggleMutation = trpc.student.toggleChecklist.useMutation({ onSuccess: () => refetchChecklist() });

  const toggleReminderMutation = trpc.student.toggleReminder.useMutation({
    onSuccess: (data) => {
      setReminderOn(data.enabled);
      if (data.enabled) {
        toast.success(`已开启出愿提醒`, { description: `${school.university} 出愿开始/截止前 7 天将自动通知` });
      } else {
        toast.info(`已关闭出愿提醒`, { description: school.university });
      }
    },
    onError: (err) => {
      toast.error("提醒设置失败", { description: err.message });
    },
  });

  const handleToggleReminder = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    toggleReminderMutation.mutate({
      id: school.id,
      enabled: !reminderOn,
      university: school.university,
      faculty: school.faculty,
      origin: window.location.origin,
    });
  }, [reminderOn, school.id, school.university, school.faculty, toggleReminderMutation]);
  const checkedItems = useMemo(() => new Set(checklistData?.checkedItems ?? []), [checklistData]);
  const totalItems = ALL_CHECKLIST_ITEMS.length;
  const checkedCount = ALL_CHECKLIST_ITEMS.filter(i => checkedItems.has(i.id)).length;

  const handleToggle = useCallback((itemKey: string, current: boolean) => {
    toggleMutation.mutate({ university: school.university, faculty: school.faculty, itemKey, checked: !current });
  }, [school.university, school.faculty, toggleMutation]);

  const { data: writingData } = trpc.student.writingProgress.useQuery(queryInput, { enabled: expanded && activeTab === "writing" });
  const { data: interviewData } = trpc.student.interviewProgress.useQuery(queryInput, { enabled: expanded && activeTab === "interview" });

  const tabs = [
    { key: "schedule" as const, label: "出愿时间表", icon: Calendar },
    { key: "checklist" as const, label: `出愿清单${expanded && activeTab === "checklist" ? ` ${checkedCount}/${totalItems}` : ""}`, icon: ClipboardList },
    { key: "writing" as const, label: "志望理由书", icon: FileText },
    { key: "interview" as const, label: "面试辅导", icon: MessageSquare },
  ];

  // 卡片顶部渐变线颜色（根据紧急程度）
  const topLineColor = useMemo(() => {
    if (!nextDeadline) return "var(--blue)";
    if (nextDeadline.days <= 7) return "var(--red)";
    if (nextDeadline.days <= 30) return "#D97706";
    return "var(--blue)";
  }, [nextDeadline]);

  return (
    <div style={{ borderRadius: "0.75rem", overflow: "hidden", background: "var(--white)", border: "1px solid var(--gray-200)", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
      {/* 顶部渐变线 */}
      <div style={{ height: "2px", background: `linear-gradient(90deg, ${topLineColor} 0%, transparent 100%)` }} />

      {/* 卡片头部 */}
      <div
        style={{ padding: "1.25rem 1.5rem", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start", background: expanded ? "var(--gray-50)" : "var(--white)" }}
        onClick={() => setExpanded(v => !v)}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" as const }}>
            <BookOpen size={15} style={{ color: "var(--blue)", flexShrink: 0 }} />
            <span style={{ fontWeight: 700, fontSize: "1rem", color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
              {school.university}
            </span>
            <span style={{ fontSize: "0.8rem", color: "var(--blue)", padding: "0.1rem 0.55rem", background: "var(--blue-soft)", border: "1px solid rgba(0,82,204,0.15)", borderRadius: "999px", flexShrink: 0 }}>
              {school.faculty}
            </span>
          </div>
          {nextDeadline && (
            <div style={{ paddingLeft: "1.6rem" }}>
              <CountdownBadge days={nextDeadline.days} label={nextDeadline.label} />
            </div>
          )}
          {school.notes && (
            <span style={{ fontSize: "0.78rem", color: "var(--gray-400)", paddingLeft: "1.6rem" }}>{school.notes}</span>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0, marginLeft: "0.75rem" }}>
          {/* 提醒开关 */}
          <button
            onClick={handleToggleReminder}
            disabled={toggleReminderMutation.isPending}
            style={{
              padding: "0.3rem 0.6rem", border: "1px solid", cursor: "pointer", borderRadius: "999px",
              fontSize: "0.72rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.3rem",
              background: reminderOn ? "var(--blue-soft)" : "var(--gray-50)",
              color: reminderOn ? "var(--blue)" : "var(--gray-400)",
              borderColor: reminderOn ? "rgba(0,82,204,0.25)" : "var(--gray-200)",
              transition: "all 0.15s ease",
              opacity: toggleReminderMutation.isPending ? 0.6 : 1,
            }}
            title={reminderOn ? "点击关闭出愿提醒" : "点击开启出愿提醒（出愿开始/截止前7天通知）"}
          >
            {reminderOn ? <Bell size={11} /> : <BellOff size={11} />}
            {reminderOn ? "提醒已开" : "开启提醒"}
          </button>
          <button
            onClick={e => { e.stopPropagation(); onRemove(school.id); }}
            style={{ padding: "0.3rem", color: "var(--red)", background: "none", border: "none", cursor: "pointer", borderRadius: "0.375rem", opacity: 0.6 }}
            title="删除该学校"
          >
            <Trash2 size={14} />
          </button>
          {expanded ? <ChevronUp size={17} style={{ color: "var(--gray-400)" }} /> : <ChevronDown size={17} style={{ color: "var(--gray-400)" }} />}
        </div>
      </div>

      {/* 展开内容 */}
      {expanded && (
        <div>
          {/* Tab 切换 */}
          <div style={{ display: "flex", borderTop: "1px solid var(--gray-100)", background: "var(--gray-50)" }}>
            {tabs.map(tab => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    flex: 1, padding: "0.65rem 0.5rem", fontSize: "0.78rem",
                    fontWeight: active ? 700 : 400,
                    color: active ? "var(--blue)" : "var(--gray-400)",
                    background: active ? "var(--white)" : "none",
                    border: "none",
                    borderBottom: active ? "2px solid var(--blue)" : "2px solid transparent",
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.3rem",
                    transition: "all 0.15s ease",
                  }}
                >
                  <Icon size={12} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div style={{ padding: "1.25rem 1.5rem" }}>
            {/* 出愿时间表 */}
            {activeTab === "schedule" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {/* 待提醒事项列表：提醒已开时显示距今≤7天的节点 */}
                {reminderOn && admissionInfo && (() => {
                  const upcomingItems = extractKeyDates(admissionInfo, school.faculty)
                    .map(d => ({ ...d, days: daysUntil(d.value) }))
                    .filter(d => d.days !== null && d.days >= 0 && d.days <= 7);
                  if (upcomingItems.length === 0) return (
                    <div style={{
                      display: "flex", alignItems: "center", gap: "0.6rem",
                      padding: "0.65rem 1rem", borderRadius: "0.75rem",
                      background: "var(--blue-soft)", border: "1px solid rgba(0,82,204,0.15)",
                      color: "var(--blue)", fontSize: "0.8rem",
                    }}>
                      <Bell size={13} style={{ flexShrink: 0 }} />
                      <span>提醒已开启 · 系统将在出愿开始/截止前 7 天自动通知</span>
                    </div>
                  );
                  return (
                    <div style={{
                      padding: "0.75rem 1rem", borderRadius: "0.75rem",
                      background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.2)",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem", color: "var(--red)", fontSize: "0.8rem", fontWeight: 700 }}>
                        <Bell size={13} />
                        <span>⏰ 提醒已开启 · 以下节点即将到来（7天内）</span>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        {upcomingItems.map((item, i) => (
                          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.8rem" }}>
                            <span style={{ color: "var(--gray-700)" }}>{item.label}</span>
                            <span style={{ fontWeight: 700, color: "var(--red)" }}>
                              {item.days === 0 ? "今日截止" : `还剩 ${item.days} 天（${item.value}）`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
                {admissionInfo ? (
                  <>
                    {nextDeadline && nextDeadline.days <= 30 && (
                      <div style={{
                        display: "flex", alignItems: "center", gap: "0.6rem",
                        padding: "0.65rem 1rem", borderRadius: "0.75rem",
                        background: nextDeadline.days <= 7 ? "var(--red-soft)" : "#FFFBEB",
                        border: `1px solid ${nextDeadline.days <= 7 ? "rgba(232,0,45,0.2)" : "rgba(217,119,6,0.2)"}`,
                        color: nextDeadline.days <= 7 ? "var(--red)" : "#D97706",
                        fontSize: "0.82rem", fontWeight: 600,
                      }}>
                        <AlertTriangle size={14} style={{ flexShrink: 0 }} />
                        <span>
                          {nextDeadline.days === 0
                            ? `【今日截止】${nextDeadline.label} 今天到期，请立即处理！`
                            : nextDeadline.days <= 7
                            ? `【紧急】${nextDeadline.label} 还剩 ${nextDeadline.days} 天（${nextDeadline.value}），请尽快完成！`
                            : `【提醒】${nextDeadline.label} 还剩 ${nextDeadline.days} 天（${nextDeadline.value}），请注意安排时间。`}
                        </span>
                      </div>
                    )}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                      <DateRow label="网络出愿开始" value={admissionInfo.applicationStartOnline} />
                      <DateRow label="网络出愿截止" value={admissionInfo.applicationEndOnline} isDeadline />
                      <DateRow label="材料寄送开始" value={admissionInfo.applicationStartDoc} />
                      <DateRow label="材料寄送截止" value={admissionInfo.applicationEndDoc} isDeadline />
                    </div>
                    {facultySchedule ? (
                      <div>
                        <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.5rem", letterSpacing: "0.05em" }}>
                          {school.faculty} 考试日程
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
                          <DateRow label="笔试日期" value={facultySchedule.examDate} isDeadline />
                          <DateRow label="面试日期" value={facultySchedule.interviewDate} isDeadline />
                          <DateRow label="结果公布" value={facultySchedule.resultDate} />
                        </div>
                      </div>
                    ) : (
                      <p style={{ fontSize: "0.82rem", color: "var(--gray-400)", padding: "0.5rem 0" }}>
                        该学部暂无详细考试日程数据，请参考大学官网公告。
                      </p>
                    )}
                    <p style={{ fontSize: "0.72rem", color: "var(--gray-300)", lineHeight: 1.6 }}>
                      * 以上日期为 2026 年度实绩，仅供参考。2027 年度募集要项以大学官网公告为准。
                    </p>
                  </>
                ) : (
                  <p style={{ fontSize: "0.85rem", color: "var(--gray-400)" }}>暂无该大学的出愿时间表数据，请参考大学官网公告。</p>
                )}
              </div>
            )}

            {/* 出愿清单 */}
            {activeTab === "checklist" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {/* 进度条 */}
                <div style={{ marginBottom: "0.75rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "var(--gray-400)", marginBottom: "0.35rem" }}>
                    <span>出愿清单进度</span>
                    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontWeight: 700, color: "var(--blue)" }}>{checkedCount} / {totalItems}</span>
                  </div>
                  <div style={{ height: "5px", background: "var(--gray-100)", borderRadius: "999px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(checkedCount / totalItems) * 100}%`, background: "var(--blue)", borderRadius: "999px", transition: "width 0.3s ease" }} />
                  </div>
                </div>
                {nextDeadline && nextDeadline.days <= 30 && (
                  <div style={{
                    display: "flex", alignItems: "center", gap: "0.5rem",
                    padding: "0.55rem 0.75rem", borderRadius: "0.75rem", marginBottom: "0.25rem",
                    background: nextDeadline.days <= 7 ? "var(--red-soft)" : "#FFFBEB",
                    border: `1px solid ${nextDeadline.days <= 7 ? "rgba(232,0,45,0.2)" : "rgba(217,119,6,0.2)"}`,
                    color: nextDeadline.days <= 7 ? "var(--red)" : "#D97706",
                    fontSize: "0.78rem", fontWeight: 600,
                  }}>
                    <Clock size={12} style={{ flexShrink: 0 }} />
                    <span>{nextDeadline.label} 还剩 {nextDeadline.days} 天，请尽快完成清单准备！</span>
                  </div>
                )}
                {CHECKLIST_SECTIONS.map(section => (
                  <div key={section.id}>
                    <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--gray-400)", marginBottom: "0.35rem", letterSpacing: "0.08em", fontFamily: "'IBM Plex Mono', monospace" }}>
                      {section.phase} · {section.title}
                    </div>
                    {section.items.map(item => {
                      const isChecked = checkedItems.has(item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleToggle(item.id, isChecked)}
                          style={{
                            width: "100%", display: "flex", alignItems: "center", gap: "0.65rem",
                            padding: "0.5rem 0.75rem", marginBottom: "0.2rem",
                            background: isChecked ? "#F0FDF4" : "var(--white)",
                            border: `1px solid ${isChecked ? "rgba(22,163,74,0.25)" : "var(--gray-200)"}`,
                            borderRadius: "0.5rem", cursor: "pointer", textAlign: "left" as const,
                            transition: "all 0.15s ease",
                          }}
                        >
                          {isChecked
                            ? <CheckCircle2 size={15} style={{ color: "#16A34A", flexShrink: 0 }} />
                            : <Circle size={15} style={{ color: "var(--gray-300)", flexShrink: 0 }} />}
                          <span style={{ fontSize: "0.82rem", color: isChecked ? "#16A34A" : "var(--gray-700)", textDecoration: isChecked ? "line-through" : "none" }}>
                            {item.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}

            {/* 志望理由书进度 */}
            {activeTab === "writing" && (
              <div>
                {!writingData || writingData.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--gray-300)", fontSize: "0.9rem" }}>
                    <FileText size={32} style={{ margin: "0 auto 0.75rem", opacity: 0.3 }} />
                    <p style={{ color: "var(--gray-400)" }}>该学部暂无志望理由书修改记录</p>
                    <p style={{ fontSize: "0.8rem", marginTop: "0.35rem", color: "var(--gray-300)" }}>前往「志望理由书修改服务」提交申请</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {writingData.map((item, idx) => {
                      const statusInfo = STATUS_LABEL[item.status] ?? STATUS_LABEL.pending;
                      const deadlineDays = daysUntil(item.deadline);
                      const deadlineCfg = getUrgencyConfig(deadlineDays);
                      return (
                        <div key={item.id} style={{ padding: "1rem", border: "1px solid var(--gray-200)", borderRadius: "0.75rem", background: "var(--white)" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                            <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gray-900)" }}>第 {writingData.length - idx} 次提交</span>
                            <span style={{ fontSize: "0.75rem", padding: "0.15rem 0.6rem", borderRadius: "999px", background: statusInfo.bg, color: statusInfo.color, fontWeight: 600 }}>
                              {statusInfo.text}
                            </span>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.35rem", fontSize: "0.78rem", color: "var(--gray-400)", marginBottom: "0.5rem" }}>
                            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                              截止日期：{item.deadline}
                              {deadlineDays !== null && deadlineDays >= 0 && deadlineDays <= 30 && (
                                <span style={{ fontSize: "0.68rem", padding: "0.05rem 0.35rem", borderRadius: "999px", background: deadlineCfg.bg, color: deadlineCfg.text, border: `1px solid ${deadlineCfg.border}`, fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>
                                  {deadlineCfg.label}
                                </span>
                              )}
                            </span>
                            <span>提交时间：{new Date(item.createdAt).toLocaleDateString("zh-CN")}</span>
                            <span>字数：{item.essayContent?.length ?? 0} 字</span>
                            {item.isPaid === 1 && <span style={{ color: "#D97706" }}>付费提交</span>}
                          </div>
                          {item.adminNotes && (
                            <div style={{ marginTop: "0.5rem", padding: "0.6rem 0.75rem", background: "#FFFBEB", borderRadius: "0.5rem", borderLeft: "3px solid #D97706" }}>
                              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#D97706", marginBottom: "0.2rem" }}>管理员备注</div>
                              <div style={{ fontSize: "0.8rem", color: "var(--gray-700)", whiteSpace: "pre-wrap" }}>{item.adminNotes}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 面试辅导进度 */}
            {activeTab === "interview" && (
              <div>
                {!interviewData || interviewData.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "2rem 0", fontSize: "0.9rem" }}>
                    <MessageSquare size={32} style={{ margin: "0 auto 0.75rem", opacity: 0.3, color: "var(--gray-300)" }} />
                    <p style={{ color: "var(--gray-400)" }}>该学部暂无面试辅导记录</p>
                    <p style={{ fontSize: "0.8rem", marginTop: "0.35rem", color: "var(--gray-300)" }}>前往「面试辅导服务」预约</p>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {interviewData.map((item, idx: number) => {
                      const statusInfo = STATUS_LABEL[item.status] ?? STATUS_LABEL.pending;
                      const serviceLabel = item.serviceType === "script" ? "面试稿梳理" : "模拟面试";
                      const interviewDays = daysUntil(item.interviewDate);
                      const interviewCfg = getUrgencyConfig(interviewDays);
                      const isOnline = !item.interviewMode || item.interviewMode === "online";
                      const modeLabel = isOnline ? "线上（Lark会议）" : "线下";
                      let availableTimesList: string[] = [];
                      try { if (item.availableTimes) availableTimesList = JSON.parse(item.availableTimes); } catch {}
                      return (
                        <div key={item.id} style={{ padding: "1rem", border: "1px solid var(--gray-200)", borderRadius: "0.75rem", background: "var(--white)" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                            <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gray-900)" }}>第 {interviewData.length - idx} 次 · {serviceLabel}</span>
                            <span style={{ fontSize: "0.75rem", padding: "0.15rem 0.6rem", borderRadius: "999px", background: statusInfo.bg, color: statusInfo.color, fontWeight: 600 }}>
                              {statusInfo.text}
                            </span>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.35rem", fontSize: "0.78rem", color: "var(--gray-400)", marginBottom: "0.5rem" }}>
                            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                              正式面试：{item.interviewDate}
                              {interviewDays !== null && interviewDays >= 0 && interviewDays <= 30 && (
                                <span style={{ fontSize: "0.68rem", padding: "0.05rem 0.35rem", borderRadius: "999px", background: interviewCfg.bg, color: interviewCfg.text, border: `1px solid ${interviewCfg.border}`, fontFamily: "'IBM Plex Mono', monospace", fontWeight: 600 }}>
                                  {interviewCfg.label}
                                </span>
                              )}
                            </span>
                            <span style={{ color: isOnline ? "var(--blue)" : "#16A34A", fontWeight: 600 }}>
                              辅导方式：{modeLabel}
                            </span>
                            <span>提交时间：{new Date(item.createdAt).toLocaleDateString("zh-CN")}</span>
                            {item.isPaid === 1 && <span style={{ color: "#D97706" }}>付费提交</span>}
                          </div>

                          {/* 可用时间段 */}
                          {availableTimesList.length > 0 && (
                            <div style={{ marginTop: "0.5rem", padding: "0.6rem 0.75rem", background: "var(--gray-50)", borderRadius: "0.5rem", border: "1px solid var(--gray-200)" }}>
                              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--gray-500)", marginBottom: "0.4rem" }}>您提交的可用时间段</div>
                              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                                {availableTimesList.map((t, i) => (
                                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.78rem", color: "var(--gray-700)" }}>
                                    <span style={{ width: "1.1rem", height: "1.1rem", borderRadius: "50%", background: "var(--blue-soft)", color: "var(--blue)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.6rem", fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                                    {t}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Lark 会议链接（线上且管理员已填写） */}
                          {isOnline && item.larkMeetingUrl && (
                            <div style={{ marginTop: "0.5rem", padding: "0.6rem 0.75rem", background: "var(--blue-soft)", borderRadius: "0.5rem", border: "1px solid rgba(0,82,204,0.15)", borderLeft: "3px solid var(--blue)" }}>
                              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--blue)", marginBottom: "0.3rem" }}>Lark 会议链接</div>
                              <a
                                href={item.larkMeetingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ fontSize: "0.82rem", color: "var(--blue)", fontWeight: 600, wordBreak: "break-all", textDecoration: "underline" }}
                              >
                                {item.larkMeetingUrl}
                              </a>
                              <div style={{ fontSize: "0.7rem", color: "var(--gray-400)", marginTop: "0.25rem" }}>点击链接加入 Lark 视频会议</div>
                            </div>
                          )}

                          {/* 线上但尚未填写会议链接 */}
                          {isOnline && !item.larkMeetingUrl && item.status !== "done" && (
                            <div style={{ marginTop: "0.5rem", padding: "0.5rem 0.75rem", background: "var(--gray-50)", borderRadius: "0.5rem", border: "1px solid var(--gray-200)" }}>
                              <div style={{ fontSize: "0.75rem", color: "var(--gray-400)" }}>
                                Lark 会议链接将在辅导时间确认后通过微信发送给您，请注意查收。
                              </div>
                            </div>
                          )}

                          {item.scriptContent && (
                            <div style={{ fontSize: "0.78rem", color: "var(--gray-400)", marginTop: "0.5rem" }}>
                              面试稿：{item.scriptContent.length} 字
                            </div>
                          )}
                          {item.adminNotes && (
                            <div style={{ marginTop: "0.5rem", padding: "0.6rem 0.75rem", background: "#FFFBEB", borderRadius: "0.5rem", borderLeft: "3px solid #D97706" }}>
                              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#D97706", marginBottom: "0.2rem" }}>管理员备注</div>
                              <div style={{ fontSize: "0.8rem", color: "var(--gray-700)", whiteSpace: "pre-wrap" }}>{item.adminNotes}</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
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

function AddSchoolModal({ wechat, name, onClose, onSuccess, admissionEvents }: {
  wechat: string; name: string; onClose: () => void; onSuccess: () => void; admissionEvents: AdmissionEvent[];
}) {
  const [university, setUniversity] = useState("");
  const [faculty, setFaculty] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const universityList = useMemo(() => admissionEvents.map(e => e.university), []);
  const selectedEvent = useMemo(() => admissionEvents.find(e => e.university === university), [university]);
  const facultyList = useMemo(() => {
    if (!selectedEvent) return [];
    const seen = new Set<string>();
    return selectedEvent.faculties.filter(f => { if (seen.has(f.faculty)) return false; seen.add(f.faculty); return true; });
  }, [selectedEvent]);

  const bindMutation = trpc.student.bindSchool.useMutation({
    onSuccess: () => { onSuccess(); onClose(); },
    onError: (e) => setError(e.message),
  });

  const handleSubmit = () => {
    if (!university) { setError("请选择大学"); return; }
    if (!faculty) { setError("请选择学部"); return; }
    setError("");
    bindMutation.mutate({ wechat, name, university, faculty, notes: notes || undefined });
  };

  const selectStyle: React.CSSProperties = {
    width: "100%", padding: "0.65rem 0.75rem", fontSize: "0.88rem",
    border: "1px solid var(--gray-200)", borderRadius: "0.75rem",
    background: "var(--white)", color: "var(--gray-900)", outline: "none",
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
      <div style={{ background: "var(--white)", borderRadius: "1rem", padding: "2rem", width: "100%", maxWidth: "480px", boxShadow: "0 20px 60px rgba(0,0,0,0.12)", border: "1px solid var(--gray-200)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--gray-900)", letterSpacing: "-0.02em" }}>添加出愿学校</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--gray-400)", padding: "0.25rem" }}>
            <X size={18} />
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>志望大学 *</label>
            <select value={university} onChange={e => { setUniversity(e.target.value); setFaculty(""); }} style={selectStyle}>
              <option value="">请选择大学</option>
              {universityList.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>志望学部 *</label>
            <select value={faculty} onChange={e => setFaculty(e.target.value)} style={{ ...selectStyle, opacity: !university ? 0.5 : 1 }} disabled={!university}>
              <option value="">请选择学部</option>
              {facultyList.map(f => <option key={f.faculty} value={f.faculty}>{f.faculty}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>备注（可选）</label>
            <input
              type="text" value={notes} onChange={e => setNotes(e.target.value)}
              placeholder="如：第一志愿、保底校等"
              style={selectStyle}
            />
          </div>
          {error && <p style={{ fontSize: "0.82rem", color: "var(--red)", fontWeight: 600 }}>{error}</p>}
          <button
            onClick={handleSubmit}
            disabled={bindMutation.isPending}
            style={{
              padding: "0.75rem", background: "var(--blue)", color: "#fff",
              border: "none", borderRadius: "0.75rem", fontSize: "0.9rem", fontWeight: 700,
              cursor: bindMutation.isPending ? "not-allowed" : "pointer",
              opacity: bindMutation.isPending ? 0.6 : 1,
              letterSpacing: "-0.01em",
            }}
          >
            {bindMutation.isPending ? "添加中..." : "确认添加"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── 主页面 ───────────────────────────────────────────────────────────────────

export default function MyProgress() {
  const { admissionEvents } = useAdmissionScheduleData();
  const { user, loading: authLoading, isAuthenticated } = useAuth({ redirectOnUnauthenticated: true });
  const [wechat, setWechat] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  const { data: schools, refetch: refetchSchools, isLoading } = trpc.student.listSchools.useQuery(
    {}, { enabled: isAuthenticated }
  );
  const removeMutation = trpc.student.removeSchool.useMutation({ onSuccess: () => refetchSchools() });

  const handleSearch = () => { if (!wechat.trim()) return; setSubmitted(true); };
  const handleRemove = useCallback((id: number) => {
    if (confirm("确认删除该学校绑定？")) removeMutation.mutate({ id });
  }, [removeMutation]);

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "0.65rem 0.75rem", fontSize: "0.9rem",
    border: "1px solid var(--gray-200)", borderRadius: "0.75rem",
    background: "var(--white)", color: "var(--gray-900)", outline: "none",
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--gray-50)" }}>
      <style>{`
        @keyframes pulse-urgent {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>

      {/* ── 浅色页头 ── */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--gray-200)" }}>
        <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)" }} />
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2.5rem 1.5rem 2rem" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "0.75rem", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--blue-soft)", flexShrink: 0 }}>
              <BookOpen size={20} style={{ color: "var(--blue)" }} />
            </div>
            <div>
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: "0.72rem", color: "var(--gray-300)", letterSpacing: "0.1em", marginBottom: "0.25rem" }}>MY PROGRESS</div>
              <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "var(--gray-900)", letterSpacing: "-0.03em", marginBottom: "0.35rem" }}>学员进度追踪</h1>
              <p style={{ fontSize: "0.88rem", color: "var(--gray-400)", lineHeight: 1.7 }}>
                输入您的微信号，绑定出愿学校，系统将自动关联出愿时间表、出愿清单及服务进度，并高亮即将到期的重要节点。
              </p>
            </div>
          </div>
        </div>
      </div>

      <main style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* 微信号输入区 */}
        <div style={{ background: "var(--white)", border: "1px solid var(--gray-200)", borderRadius: "0.75rem", padding: "1.5rem", marginBottom: "1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "0.75rem", alignItems: "flex-end" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>微信号 *</label>
              <input
                type="text" value={wechat}
                onChange={e => { setWechat(e.target.value); setSubmitted(false); }}
                placeholder="请输入您的微信号"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "var(--gray-600)", marginBottom: "0.4rem" }}>姓名（添加学校时使用）</label>
              <input
                type="text" value={name}
                onChange={e => setName(e.target.value)}
                placeholder="请输入您的姓名"
                style={inputStyle}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={!wechat.trim()}
              style={{
                padding: "0.65rem 1.25rem", background: wechat.trim() ? "var(--blue)" : "var(--gray-200)",
                color: wechat.trim() ? "#fff" : "var(--gray-400)",
                border: "none", borderRadius: "0.75rem", fontSize: "0.88rem", fontWeight: 700,
                cursor: wechat.trim() ? "pointer" : "not-allowed",
                whiteSpace: "nowrap" as const, letterSpacing: "-0.01em",
              }}
            >
              查询进度
            </button>
          </div>
        </div>

        {/* 图例说明 */}
        {submitted && schools && schools.length > 0 && (
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" as const, marginBottom: "1rem", padding: "0.65rem 1rem", background: "var(--white)", border: "1px solid var(--gray-200)", borderRadius: "0.75rem", fontSize: "0.72rem", color: "var(--gray-400)" }}>
            <span style={{ fontWeight: 700, color: "var(--gray-600)" }}>倒计时说明：</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--red)", display: "inline-block" }} />≤7天 红色紧急</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#D97706", display: "inline-block" }} />≤30天 橙色提醒</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--blue)", display: "inline-block" }} />30天以上 蓝色正常</span>
          </div>
        )}

        {/* 学校列表 */}
        {submitted && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
              <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
                出愿学校列表
                {schools && <span style={{ fontWeight: 400, color: "var(--gray-400)", marginLeft: "0.5rem", fontSize: "0.85rem" }}>共 {schools.length} 所</span>}
              </h2>
              <button
                onClick={() => {
                  if (!name.trim()) { alert("请先填写姓名再添加学校"); return; }
                  setShowAddModal(true);
                }}
                style={{
                  display: "flex", alignItems: "center", gap: "0.4rem",
                  padding: "0.5rem 1rem", background: "var(--blue)", color: "#fff",
                  border: "none", borderRadius: "0.75rem", fontSize: "0.85rem", fontWeight: 700,
                  cursor: "pointer", letterSpacing: "-0.01em",
                }}
              >
                <Plus size={14} />
                添加学校
              </button>
            </div>

            {isLoading ? (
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
          </div>
        )}
      </main>

      {showAddModal && (
        <AddSchoolModal
          wechat={wechat} name={name}
          onClose={() => setShowAddModal(false)}
          onSuccess={() => refetchSchools()}
          admissionEvents={admissionEvents}
        />
      )}
    </div>
  );
}
