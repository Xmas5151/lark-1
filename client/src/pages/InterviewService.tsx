// 面试辅导服务 — Apple × Notion × Linear 浅色风格
// 面试稿梳理+模拟面试共享2次免费额度
// 每个微信号+大学+学部组合最多2次免费，超出锁定提交

import { useState, useEffect } from "react";
import {
  Mic, Clock, AlertTriangle, CheckCircle2, Send,
  Info, MessageSquare, UserCheck,
  Calendar, Lock, Video, MapPin, FileText, ShieldCheck,
  PartyPopper, BanIcon, Plus, Trash2,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import type { AdmissionEvent, FacultySchedule } from "@/data/admissionSchedule";
import { useAdmissionScheduleData } from "@/hooks/useLarkData";

type InterviewServiceType = "script" | "mock";
type InterviewMode = "online" | "offline";

interface TimeSlot {
  date: string;   // "2025-11-15"
  period: string; // "上午 09:00–11:00"
}

interface FormData {
  name: string; wechat: string;
  university: string; faculty: string;
  serviceType: InterviewServiceType;
  interviewMode: InterviewMode;
  timeSlots: TimeSlot[];
  scriptContent: string; notes: string;
}

const FREE_LIMIT = 2;
const getSubjectLabel = (subject?: string | null) => subject === "science" ? "理科" : subject === "liberal_arts" ? "文科" : "未确认";
const getUrlParam = (key: string) => typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get(key)?.trim() ?? "";
const INITIAL_SLOTS_COUNT = 4;
const SLOTS_REQUIRED = 4; // 提交所需的最少可用时间段数量，后续可继续追加
const DEADLINE_DAYS_REQUIRED = 7; // 面试预约：正式面试日前不足7个自然日不可提交

// ── 院校数据辅助函数 ───────────────────────────────────────────────────────────
/** 获取所有有面试日期的大学名称列表（去重） */
function getUniversitiesWithInterview(admissionEvents: AdmissionEvent[]): string[] {
  const set = new Set<string>();
  admissionEvents.forEach(ev => {
    if (ev.faculties && ev.faculties.some((f: { interviewDate?: string }) => f.interviewDate)) {
      set.add(ev.university);
    }
  });
  return Array.from(set).sort();
}

/** 获取指定大学下有面试日期的学部列表 */
function getFacultiesForUniversity(admissionEvents: AdmissionEvent[], university: string): string[] {
  const ev = admissionEvents.find(e => e.university === university);
  if (!ev || !ev.faculties) return [];
  return ev.faculties
    .filter((f: { faculty: string; interviewDate?: string }) => f.interviewDate)
    .map((f: { faculty: string }) => f.faculty);
}

/** 从 admissionSchedule 中查找指定大学+学部的面试日期 */
function getInterviewDate(admissionEvents: AdmissionEvent[], university: string, faculty: string): string {
  if (!university || !faculty) return "";
  const ev = admissionEvents.find((e) => e.university === university);
  if (!ev || !ev.faculties) return "";
  const f = ev.faculties.find((f: { faculty: string; interviewDate?: string }) => f.faculty === faculty);
  return f?.interviewDate ?? "";
}

// ── 7个自然日截止判断 ───────────────────────────────────────────────────────────
/** 计算距目标日期的自然日剩余天数（负数=已过期） */
function calcDaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  if (isNaN(target.getTime())) return null;
  target.setHours(0, 0, 0, 0);
  return Math.floor((target.getTime() - today.getTime()) / 86400000);
}

/** 计算从明天到目标日期（含目标日期）之间剩余的工作日数量 */
function calcWorkdaysLeft(dateStr: string): number | null {
  const target = new Date(dateStr + "T00:00:00");
  if (isNaN(target.getTime())) return null;
  target.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (target <= today) return 0;

  let count = 0;
  const cur = new Date(today);
  cur.setDate(cur.getDate() + 1);
  while (cur <= target) {
    const day = cur.getDay();
    if (day !== 0 && day !== 6) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}

/**
 * 根据 admissionSchedule 中关联的正式面试日期，判断是否不足7个自然日或已经截止。
 * 截止状态只影响提交按钮，不锁定整页表单，学员仍可切换其他大学/学部。
 */
function checkDeadline(interviewDate: string): {
  isDeadlinePassed: boolean;
  interviewDateStr: string;
  daysLeft: number | null;
  workdaysLeft: number | null;
} {
  const dateStr = interviewDate.trim();
  if (!dateStr) return { isDeadlinePassed: false, interviewDateStr: "", daysLeft: null, workdaysLeft: null };

  const daysLeft = calcDaysLeft(dateStr);
  const workdaysLeft = calcWorkdaysLeft(dateStr);
  if (daysLeft === null || workdaysLeft === null) {
    return { isDeadlinePassed: false, interviewDateStr: dateStr, daysLeft, workdaysLeft };
  }

  return {
    isDeadlinePassed: daysLeft <= DEADLINE_DAYS_REQUIRED,
    interviewDateStr: dateStr,
    daysLeft,
    workdaysLeft,
  };
}

// ── 提交成功确认弹窗 ───────────────────────────────────────────────────────────

function SuccessModal({
  onClose, usedAfter, remaining, isOnline, university, faculty, serviceType,
}: {
  onClose: () => void;
  usedAfter: number;
  remaining: number;
  isOnline: boolean;
  university: string;
  faculty: string;
  serviceType: InterviewServiceType;
}) {
  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1100,
        background: "rgba(0,0,0,0.45)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1rem",
      }}
    >
      <div
        style={{
          background: "var(--white)", borderRadius: "1.25rem",
          width: "100%", maxWidth: "460px",
          boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
          border: "1px solid var(--gray-200)",
          overflow: "hidden",
        }}
      >
        {/* 顶部蓝色渐变条 */}
        <div style={{ height: "4px", background: "linear-gradient(90deg, var(--blue) 0%, #60A5FA 100%)" }} />

        <div style={{ padding: "2rem 1.75rem 1.75rem" }}>
          {/* 图标 + 标题 */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "1.5rem" }}>
            <div style={{
              width: "3.5rem", height: "3.5rem", borderRadius: "1rem",
              background: "rgba(0,82,204,0.08)", display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: "1rem",
            }}>
              <PartyPopper style={{ width: "1.75rem", height: "1.75rem", color: "var(--blue)" }} />
            </div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--gray-900)", letterSpacing: "-0.03em", margin: "0 0 0.4rem" }}>
              预约申请已提交！
            </h2>
            <p style={{ fontSize: "0.85rem", color: "var(--gray-500)", margin: 0 }}>
              {university} · {faculty}
            </p>
          </div>

          {/* 核心提示：2个工作日内确认 */}
          <div style={{
            padding: "1rem 1.25rem", borderRadius: "0.875rem",
            background: "#FFFBEB", border: "1px solid rgba(217,119,6,0.25)",
            borderLeft: "3px solid #D97706",
            marginBottom: "1rem",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
              <Clock style={{ width: "0.9rem", height: "0.9rem", color: "#D97706", flexShrink: 0 }} />
              <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "#92400E" }}>辅导时间安排</span>
            </div>
            <p style={{ fontSize: "0.82rem", color: "#78350F", lineHeight: 1.6, margin: 0 }}>
              提交成功！当前状态为 <strong style={{ color: "#92400E", fontWeight: 900 }}>受付中</strong>。线上辅导确认后进入已发放链接，线下辅导确认后显示5G教室；状态可在
              <strong style={{ color: "#92400E", fontWeight: 900 }}>学员个人页面</strong>查看，<strong style={{ color: "#92400E", fontWeight: 900 }}>学务机器人</strong>也会在群里同步通知您。
            </p>
          </div>

          {/* 线上/线下提示 */}
          {isOnline ? (
            <div style={{
              padding: "0.875rem 1.25rem", borderRadius: "0.875rem",
              background: "var(--blue-soft)", border: "1px solid rgba(0,82,204,0.15)",
              marginBottom: "1rem",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                <Video style={{ width: "0.85rem", height: "0.85rem", color: "var(--blue)", flexShrink: 0 }} />
                <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--blue)" }}>线上辅导 · Lark 会议</span>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--gray-600)", margin: 0, lineHeight: 1.5 }}>
                受付完成后，状态将更新为<strong style={{ color: "#0052CC", fontWeight: 900 }}>已发放链接</strong>，Lark 会议链接可在<strong style={{ color: "#0052CC", fontWeight: 900 }}>学员个人页面</strong>查看，<strong style={{ color: "#0052CC", fontWeight: 900 }}>学务机器人</strong>也会在群里同步通知您。
              </p>
            </div>
          ) : (
            <div style={{
              padding: "0.875rem 1.25rem", borderRadius: "0.875rem",
              background: "rgba(0,82,204,0.05)", border: "1px solid rgba(0,82,204,0.15)",
              marginBottom: "1rem",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                <MapPin style={{ width: "0.85rem", height: "0.85rem", color: "var(--blue)", flexShrink: 0 }} />
                <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--blue)" }}>线下辅导 · 到校面谈</span>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--gray-600)", margin: 0, lineHeight: 1.5 }}>
                受付完成后，状态将更新为<strong style={{ color: "var(--blue)", fontWeight: 900 }}>5G教室</strong>，具体教室和注意事项可在<strong style={{ color: "var(--blue)", fontWeight: 900 }}>学员个人页面</strong>查看，<strong style={{ color: "var(--blue)", fontWeight: 900 }}>学务机器人</strong>也会在群里同步通知您。
              </p>
            </div>
          )}


          {/* 剩余次数 */}
          <div style={{
            padding: "0.75rem 1rem", borderRadius: "0.75rem",
            background: "var(--gray-50)", border: "1px solid var(--gray-200)",
            fontSize: "0.8rem", color: "var(--gray-600)",
            display: "flex", alignItems: "center", gap: "0.5rem",
            marginBottom: "1.5rem",
          }}>
            <Info style={{ width: "0.85rem", height: "0.85rem", flexShrink: 0, color: "var(--gray-400)" }} />
            该学部已使用 <strong style={{ color: "var(--gray-900)" }}>{usedAfter}/{FREE_LIMIT}</strong> 次免费辅导
            {remaining > 0
              ? <>，剩余 <strong style={{ color: "var(--blue)" }}>{remaining}</strong> 次</>  
              : <span style={{ color: "var(--red)", fontWeight: 600 }}>，免费次数已用完</span>}
          </div>

          {/* 关闭按钮 */}
          <button
            onClick={onClose}
            style={{
              width: "100%", padding: "0.75rem",
              background: "var(--blue)", color: "#fff",
              border: "none", borderRadius: "0.875rem",
              fontSize: "0.9rem", fontWeight: 700, cursor: "pointer",
              transition: "background 0.15s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "#0041A8")}
            onMouseLeave={e => (e.currentTarget.style.background = "var(--blue)")}
          >
            我知道了
          </button>
        </div>
      </div>
    </div>
  );
}

// ── 时段选项 ──────────────────────────────────────────────────────────────────
const PERIOD_OPTIONS = [
  "上午 09:00–11:00",
  "上午 10:00–12:00",
  "下午 13:00–15:00",
  "下午 14:00–16:00",
  "下午 15:00–17:00",
  "下午 16:00–18:00",
  "晚上 19:00–21:00",
  "晚上 20:00–22:00",
];

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

const inputCls = "w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed";
const inputBase: React.CSSProperties = {
  background: "var(--white)",
  border: "1px solid var(--gray-200)",
  color: "var(--gray-900)",
};
const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  e.target.style.borderColor = "var(--blue)";
  e.target.style.boxShadow = "0 0 0 3px rgba(0,82,204,0.08)";
};
const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  e.target.style.borderColor = "var(--gray-200)";
  e.target.style.boxShadow = "none";
};

const emptySlots = (): TimeSlot[] => Array(INITIAL_SLOTS_COUNT).fill(null).map(() => ({ date: "", period: "" }));

// ── 服务规则弹窗 ──────────────────────────────────────────────────────────────
function RulesModal({
  serviceType,
  onAgree,
  onClose,
}: {
  serviceType: InterviewServiceType;
  onAgree: () => void;
  onClose: () => void;
}) {
  const [checked, setChecked] = useState(false);
  const isScript = serviceType === "script";
  const selectedRule = {
    title: isScript ? "面试稿梳理规则" : "模拟面试规则",
    badge: isScript ? "SCRIPT" : "MOCK",
    color: isScript ? "var(--blue)" : "#D97706",
    background: isScript ? "var(--blue-soft)" : "#FFFBEB",
    items: isScript
      ? [
        "距正式面试日期 7 天内或面试日期已过时不再受理。",
        "面试稿梳理需在下方文本框提交至少 10 字面试稿内容，方便辅导团队提前准备。",
      ]
      : [
        "距正式面试日期 7 天内或面试日期已过时不再受理。",
        "模拟面试需至少提交 4 个可用时间段，便于辅导团队统一协调预约。",
      ],
  };
  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(0,0,0,0.45)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1rem",
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{
          background: "var(--white)", borderRadius: "1.25rem",
          width: "100%", maxWidth: "520px",
          maxHeight: "85vh", display: "flex", flexDirection: "column",
          boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
          border: "1px solid var(--gray-200)",
          overflow: "hidden",
        }}
      >
        {/* 弹窗头部 */}
        <div style={{ padding: "1.5rem 1.5rem 1rem", borderBottom: "1px solid var(--gray-100)", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
            <div style={{ width: "2rem", height: "2rem", borderRadius: "0.5rem", background: "var(--blue-soft)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <ShieldCheck style={{ width: "1rem", height: "1rem", color: "var(--blue)" }} />
            </div>
            <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
              服务规则与受理条件
            </h2>
          </div>
          <p style={{ fontSize: "0.78rem", color: "var(--gray-400)", paddingLeft: "2.75rem" }}>
            请仔细阅读以下内容，同意后方可提交预约
          </p>
        </div>

        {/* 可滚动内容区 */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1.25rem 1.5rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* 所选服务规则 */}
            <div>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, color: selectedRule.color, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: "0.06em", marginBottom: "0.6rem" }}>
                学员已选：{selectedRule.title}
              </p>
              <div
                style={{
                  padding: "1rem", borderRadius: "0.75rem",
                  background: selectedRule.background,
                  border: `1px solid ${selectedRule.color}26`,
                  borderLeft: `3px solid ${selectedRule.color}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.65rem" }}>
                  <Clock style={{ width: "0.875rem", height: "0.875rem", color: selectedRule.color, flexShrink: 0 }} />
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--gray-900)" }}>{selectedRule.title} · 正式面试日前7天内不可提交</span>
                  <span style={{ marginLeft: "auto", fontSize: "0.7rem", fontWeight: 700, color: selectedRule.color, fontFamily: "'IBM Plex Mono', monospace" }}>{selectedRule.badge}</span>
                </div>
                <ul style={{ display: "flex", flexDirection: "column", gap: "0.42rem", paddingLeft: "0.1rem", margin: 0 }}>
                  {selectedRule.items.map((item, i) => (
                    <li key={i} style={{ display: "flex", gap: "0.45rem", fontSize: "0.82rem", color: "var(--gray-700)", lineHeight: 1.55 }}>
                      <span style={{ color: selectedRule.color, fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 缺席处罚提示 */}
            <div style={{ padding: "0.75rem 1rem", borderRadius: "0.75rem", background: "#FEE2E2", border: "1px solid #FCA5A5" }}>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                <AlertTriangle style={{ width: "1rem", height: "1rem", color: "#DC2626", flexShrink: 0, marginTop: "0.1rem" }} />
                <div style={{ fontSize: "0.82rem", color: "#991B1B", lineHeight: 1.55 }}>
                  <p style={{ fontWeight: 700, marginBottom: "0.3rem" }}>预约成功后缺席处罚规则：</p>
                  <p style={{ margin: 0 }}>• 第一次缺席：后续预约排到后边</p>
                  <p style={{ margin: "0.2rem 0 0 0" }}>• 第二次缺席：未来一个月内将不可再预约</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 底部操作区 */}
        <div style={{ padding: "1rem 1.5rem 1.25rem", borderTop: "1px solid var(--gray-100)", flexShrink: 0, background: "var(--gray-50)" }}>
          <label style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", cursor: "pointer", marginBottom: "1rem" }}>
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              style={{ marginTop: "0.15rem", width: "1rem", height: "1rem", accentColor: "var(--blue)", flexShrink: 0 }}
            />
            <span style={{ fontSize: "0.82rem", color: "var(--gray-600)", lineHeight: 1.5 }}>
              我已阅读并同意以上所选服务规则，理解辅导时间由启程塾统一确认。
            </span>
          </label>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button
              onClick={onClose}
              style={{
                flex: 1, padding: "0.65rem", borderRadius: "0.75rem",
                border: "1px solid var(--gray-200)", background: "var(--white)",
                fontSize: "0.88rem", fontWeight: 600, color: "var(--gray-600)",
                cursor: "pointer",
              }}
            >
              取消
            </button>
            <button
              onClick={() => { if (checked) { onAgree(); onClose(); } }}
              disabled={!checked}
              style={{
                flex: 2, padding: "0.65rem", borderRadius: "0.75rem",
                border: "none",
                background: checked ? "var(--blue)" : "var(--gray-200)",
                fontSize: "0.88rem", fontWeight: 700, color: checked ? "#fff" : "var(--gray-400)",
                cursor: checked ? "pointer" : "not-allowed",
                transition: "all 0.2s",
              }}
            >
              {checked ? "我已同意，继续提交" : "请先勾选同意"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 未来30天日期范围辅助函数 ─────────────────────────────────────────────────────
function getDateRange(): { min: string; max: string } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 30);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { min: fmt(tomorrow), max: fmt(maxDate) };
}

// ── 时间选择行 ─────────────────────────────────────────────────────────────────
function TimeSlotRow({
  index, slot, onChange, onRemove, disabled, required, duplicateKey,
}: {
  index: number;
  slot: TimeSlot;
  onChange: (slot: TimeSlot) => void;
  onRemove?: () => void;
  disabled?: boolean;
  required?: boolean;
  duplicateKey?: string; // 若非空则表示该行与其他行重复
}) {
  const filled = slot.date && slot.period;
  const isDuplicate = !!duplicateKey;
  const { min, max } = getDateRange();
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
      <span
        style={{
          width: "1.25rem", height: "1.25rem", borderRadius: "50%",
          background: isDuplicate ? "rgba(232,0,45,0.15)" : (filled ? "var(--blue)" : (required ? "rgba(232,0,45,0.12)" : "var(--gray-200)")),
          color: isDuplicate ? "var(--red)" : (filled ? "#fff" : (required ? "var(--red)" : "var(--gray-400)")),
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "0.62rem", fontWeight: 700,
          fontFamily: "'IBM Plex Mono', monospace",
          flexShrink: 0, transition: "all 0.2s",
        }}
      >
        {index + 1}
      </span>

      {/* 日期选择 */}
      <input
        type="date"
        value={slot.date}
        min={min}
        max={max}
        onChange={(e) => onChange({ ...slot, date: e.target.value, period: "" })}
        disabled={disabled}
        style={{
          flex: 1, padding: "0.5rem 0.6rem", fontSize: "0.82rem",
          borderRadius: "0.6rem",
          border: `1px solid ${isDuplicate ? "rgba(232,0,45,0.5)" : "var(--gray-200)"}`,
          background: "var(--white)", color: slot.date ? "var(--gray-900)" : "var(--gray-400)",
          outline: "none", minWidth: 0,
        }}
        onFocus={onFocus}
        onBlur={onBlur}
      />

      {/* 时段选择 */}
      <select
        value={slot.period}
        onChange={(e) => onChange({ ...slot, period: e.target.value })}
        disabled={disabled || !slot.date}
        style={{
          flex: "0 0 auto", width: "9rem", padding: "0.5rem 0.6rem", fontSize: "0.82rem",
          borderRadius: "0.6rem", border: "1px solid var(--gray-200)",
          background: "var(--white)", color: slot.period ? "var(--gray-900)" : "var(--gray-400)",
          outline: "none", opacity: (!slot.date || disabled) ? 0.5 : 1,
        }}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <option value="">选择时段</option>
        {PERIOD_OPTIONS.map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>

      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          disabled={disabled}
          aria-label={`删除第 ${index + 1} 个时间段`}
          title="删除该时间段"
          style={{
            width: "2rem", height: "2rem", borderRadius: "0.6rem",
            border: "1px solid rgba(232,0,45,0.2)", background: "var(--white)",
            color: "var(--red)", display: "flex", alignItems: "center", justifyContent: "center",
            cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1,
            flexShrink: 0,
          }}
        >
          <Trash2 style={{ width: "0.85rem", height: "0.85rem" }} />
        </button>
      )}
    </div>
    {isDuplicate && (
      <p style={{ fontSize: "0.72rem", color: "var(--red)", paddingLeft: "1.75rem", marginTop: "0.1rem" }}>
        与其他时间段重复，请修改
      </p>
    )}
    </div>
  );
}

// ── 主组件 ────────────────────────────────────────────────────────────────────
function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border px-4 py-3" style={{ background: "var(--gray-50)", borderColor: "var(--gray-100)" }}>
      <p className="text-[11px] font-bold mb-1" style={{ color: "var(--gray-400)" }}>{label}</p>
      <p className="text-sm font-semibold break-words" style={{ color: "var(--gray-900)" }}>{value}</p>
    </div>
  );
}

export default function InterviewService() {
  const { admissionEvents } = useAdmissionScheduleData();
  const { user, loading: authLoading } = useAuth({ redirectOnUnauthenticated: true });
  const urlUniversity = getUrlParam("university");
  const urlFaculty = getUrlParam("faculty");
  const urlInterviewDate = getUrlParam("interviewDate");
  const [formData, setFormData] = useState<FormData>({
    name: "", wechat: "", university: "", faculty: "",
    serviceType: "script",
    interviewMode: "online",
    timeSlots: emptySlots(),
    scriptContent: "", notes: "",
  });
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<{ usedAfter: number; remaining: number } | null>(null);

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      name: user?.chineseName?.trim() || prev.name,
      wechat: user?.openId?.trim() || prev.wechat,
      university: urlUniversity || prev.university,
      faculty: urlFaculty || prev.faculty,
    }));
  }, [user?.chineseName, user?.openId, urlUniversity, urlFaculty]);

  const bookMutation = trpc.interview.book.useMutation();
  const debouncedWechat = useDebounce(formData.wechat, 600);
  const debouncedUniversity = useDebounce(formData.university, 600);
  const debouncedFaculty = useDebounce(formData.faculty, 600);
  const canQuery = debouncedWechat.trim().length > 0 && debouncedUniversity.trim().length > 0 && debouncedFaculty.trim().length > 0;
  const { data: countData } = trpc.interview.getCount.useQuery(
    { wechat: debouncedWechat, university: debouncedUniversity, faculty: debouncedFaculty },
    { enabled: canQuery }
  );
  const used = countData?.used ?? 0;
  const remaining = countData?.remaining ?? FREE_LIMIT;
  const isFull = canQuery && (countData?.isFull ?? false);

  const updateSlot = (idx: number, slot: TimeSlot) => {
    const slots = [...formData.timeSlots];
    slots[idx] = slot;
    setFormData({ ...formData, timeSlots: slots });
  };

  const addSlot = () => {
    setFormData({
      ...formData,
      timeSlots: [...formData.timeSlots, { date: "", period: "" }],
    });
  };

  const removeSlot = (idx: number) => {
    if (idx < SLOTS_REQUIRED) return;
    setFormData({
      ...formData,
      timeSlots: formData.timeSlots.filter((_, slotIdx) => slotIdx !== idx),
    });
  };

  // 将 TimeSlot[] 转为字符串数组传给后端
  const slotsToStrings = (slots: TimeSlot[]): string[] =>
    slots.map((s) => s.date && s.period ? `${s.date} ${s.period}` : "").filter(Boolean);

  const handleSubmitClick = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.wechat || !formData.university || !formData.faculty) {
      setSubmitError("学员绑定信息或报考院校不完整，请返回学员资料或院校服务入口确认"); return;
    }
    const autoInterviewDate = urlInterviewDate || getInterviewDate(admissionEvents, formData.university, formData.faculty);

    const filledSlots = formData.timeSlots.filter(s => s.date && s.period);
    if (filledSlots.length < SLOTS_REQUIRED) {
      setSubmitError(`请至少选择 ${SLOTS_REQUIRED} 个可用时间段（日期+时段均需选择）`); return;
    }

    // 检查重复时间段
    const slotKeys = filledSlots.map(s => `${s.date}|${s.period}`);
    const hasDuplicate = slotKeys.length !== new Set(slotKeys).size;
    if (hasDuplicate) {
      setSubmitError("存在重复的时间段，请修改后再提交"); return;
    }

    if (formData.serviceType === "script" && formData.scriptContent.trim().length < 10) {
      setSubmitError("面试稿梳理服务需要提交面试稿内容（至少10字）"); return;
    }

    if (isFull) { setSubmitError("该学部免费辅导次数已用完，无法提交"); return; }

    const deadlineStatus = checkDeadline(autoInterviewDate);
    if (autoInterviewDate && deadlineStatus.isDeadlinePassed) {
      setSubmitError(`距离正式面试日期不足 ${DEADLINE_DAYS_REQUIRED} 天或已截止，无法提交面试辅导预约。`); return;
    }

    setSubmitError(null);

    if (!agreedToRules) {
      setShowRulesModal(true);
      return;
    }

    doSubmit();
  };

  const doSubmit = async () => {
    setSubmitting(true); setSubmitError(null);
    try {
      const latestInterviewDate = urlInterviewDate || getInterviewDate(admissionEvents, formData.university, formData.faculty);
      const latestDeadlineStatus = checkDeadline(latestInterviewDate);
      if (latestInterviewDate && latestDeadlineStatus.isDeadlinePassed) {
        setSubmitError(`距离正式面试日期不足 ${DEADLINE_DAYS_REQUIRED} 天或已截止，无法提交面试辅导预约。`);
        return;
      }
      const result = await bookMutation.mutateAsync({
        name: formData.name, wechat: formData.wechat,
        university: formData.university, faculty: formData.faculty,
        interviewDate: latestInterviewDate || "无需填写面试截止日期",
        serviceType: formData.serviceType,
        interviewMode: formData.interviewMode,
        availableTimes: slotsToStrings(formData.timeSlots),
        scriptContent: formData.scriptContent || undefined,
        notes: formData.notes || undefined,
      });
      setSubmitResult({ usedAfter: result.usedAfter, remaining: result.remaining });
      setSubmitted(true);
      setShowSuccessModal(true); // 提交成功后显示确认弹窗
    } catch (err: any) {
      setSubmitError(err?.data?.message || err?.message || "提交失败，请稍后重试");
    } finally { setSubmitting(false); }
  };

  // ── 7个自然日截止判断（系统自动关联面试日期）──
  const autoInterviewDate = urlInterviewDate || getInterviewDate(admissionEvents, formData.university, formData.faculty);
  const { isDeadlinePassed, interviewDateStr, daysLeft, workdaysLeft } = checkDeadline(autoInterviewDate);
  const isExpired = !!autoInterviewDate && isDeadlinePassed;
  const isOnline = formData.serviceType === "mock" && formData.interviewMode === "online";


  return (
    <div className="min-h-screen" style={{ background: "var(--gray-50)" }}>

      {/* 规则弹窗 */}
      {showRulesModal && (
        <RulesModal
          serviceType={formData.serviceType}
          onAgree={() => { setAgreedToRules(true); setShowRulesModal(false); setTimeout(doSubmit, 50); }}
          onClose={() => setShowRulesModal(false)}
        />
      )}

      {/* 提交成功确认弹窗 */}
      {showSuccessModal && submitResult && (
        <SuccessModal
          onClose={() => {
            setShowSuccessModal(false);
            setSubmitted(false);
            setSubmitResult(null);
            setAgreedToRules(false);
            setFormData(prev => ({
              ...prev,
              serviceType: "script",
              interviewMode: "online",
              timeSlots: emptySlots(),
              scriptContent: "",
              notes: "",
            }));
          }}
          usedAfter={submitResult.usedAfter}
          remaining={submitResult.remaining}
          isOnline={formData.interviewMode === "online"}
          university={formData.university}
          faculty={formData.faculty}
          serviceType={formData.serviceType}
        />
      )}

      {/* ── 浅色页头 ── */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--gray-200)" }}>
        <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)" }} />
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--blue-soft)" }}>
              <Mic className="w-5 h-5" style={{ color: "var(--blue)" }} />
            </div>
            <div>
              <div className="section-number mb-1">INTERVIEW COACHING</div>
              <h1 className="font-bold mb-1.5" style={{ fontSize: "1.75rem", letterSpacing: "-0.03em", color: "var(--gray-900)" }}>
                面试辅导服务
              </h1>
              <p className="text-sm" style={{ color: "var(--gray-500)" }}>
                面试稿梳理 · 模拟面试，每所大学每学部合计2次免费 · 辅导团队均为日籍博士老师，纯日语辅导
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">

        {/* ── 服务简介 ── */}
        {/* ── 服务类型卡片 ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              key: "script" as InterviewServiceType,
              icon: <MessageSquare className="w-5 h-5" style={{ color: "var(--blue)" }} />,
              badge: "SCRIPT", badgeBg: "var(--blue-soft)", badgeColor: "var(--blue)",
              title: "面试稿梳理", sub: "7个工作日内安排 · 60分钟",
              price: "免费（含在学费内）", priceColor: "var(--blue)",
              note: "每所大学每学部合计限2次（与模拟面试共享）",
              scriptNote: "需提交面试稿",
              topLine: "var(--blue)",
            },
            {
              key: "mock" as InterviewServiceType,
              icon: <UserCheck className="w-5 h-5" style={{ color: "#D97706" }} />,
              badge: "MOCK", badgeBg: "#FFFBEB", badgeColor: "#D97706",
              title: "模拟面试", sub: "7个工作日内安排 · 60分钟",
              price: "免费（含在学费内）", priceColor: "#D97706",
              note: "每所大学每学部合计限2次（与面试稿梳理共享）",
              scriptNote: "面试稿可选提交",
              topLine: "#D97706",
            },
          ].map((s) => {
            const isSelected = formData.serviceType === s.key;
            return (
              <div
                key={s.key}
                className="rounded-xl p-5 overflow-hidden cursor-pointer transition-all duration-200"
                style={{
                  background: isSelected ? s.badgeBg : "var(--white)",
                  border: `1px solid ${isSelected ? s.badgeColor : "var(--gray-200)"}`,
                  boxShadow: isSelected ? `0 0 0 3px ${s.badgeColor}20` : "none",
                }}
                onClick={() => {
                  if (isFull) return;
                  // 面试稿梳理仅支持线下，切换时自动重置为 offline
                  const newMode = s.key === "script" ? "offline" : formData.interviewMode;
                  setFormData({ ...formData, serviceType: s.key, interviewMode: newMode });
                  setAgreedToRules(false);
                }}
              >
                <div style={{ height: "2px", background: s.topLine, borderRadius: "2px", marginBottom: "16px" }} />
                <div className="flex items-center gap-2 mb-3">
                  {s.icon}
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: s.badgeBg, color: s.badgeColor, fontFamily: "'IBM Plex Mono', monospace" }}>
                    {s.badge}
                  </span>
                  {isSelected && (
                    <span className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: s.badgeColor, color: "#fff" }}>
                      已选
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold mb-1" style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}>{s.title}</h3>
                <p className="text-xs mb-3" style={{ color: "var(--gray-400)" }}>{s.sub}</p>
                <div className="text-sm font-bold" style={{ color: s.priceColor }}>{s.price}</div>
                <p className="text-xs mt-2" style={{ color: "var(--gray-400)" }}>{s.note}</p>
                <p className="text-xs mt-1 font-medium" style={{ color: s.badgeColor }}>{s.scriptNote}</p>
              </div>
            );
          })}
        </div>

        {/* ── 预约表单 ── */}
        <div
          className="rounded-xl p-6 relative"
          style={{
            background: "var(--white)",
            border: "1px solid var(--gray-200)",
            transition: "border-color 0.3s",
          }}
        >
          <h3 className="text-base font-bold mb-1.5" style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
            预约面试辅导
          </h3>
          <p className="text-xs mb-6" style={{ color: "var(--gray-400)" }}>
            请填写以下信息提交预约申请，辅导时间将由我方根据您提交的可用时间段统一安排，确认结果将在学员个人页面通知您。
          </p>

          {/* 剩余次数状态栏 */}
          {canQuery && (
            <div
              className="mb-5 p-3 flex items-center gap-3 text-sm rounded-xl"
              style={{
                background: isFull ? "var(--red-soft)" : used === 1 ? "#FFFBEB" : "rgba(0,82,204,0.05)",
                border: `1px solid ${isFull ? "rgba(232,0,45,0.2)" : used === 1 ? "rgba(217,119,6,0.2)" : "rgba(0,82,204,0.15)"}`,
                color: isFull ? "var(--red)" : used === 1 ? "#D97706" : "var(--blue)",
              }}
            >
              {isFull ? <Lock className="w-4 h-4 flex-shrink-0" /> : <Info className="w-4 h-4 flex-shrink-0" />}
              <span>
                {isFull
                  ? `该学部（${debouncedUniversity} · ${debouncedFaculty}）的免费辅导次数（${FREE_LIMIT}次）已用完，如需继续请联系客服付费提交。`
                  : `该学部已使用 ${used}/${FREE_LIMIT} 次免费辅导，剩余 ${remaining} 次${used === 1 ? "（最后一次，请合理安排）" : ""}`}
              </span>
            </div>
          )}

          {isFull && (
            <div
              className="mb-5 p-4 rounded-xl text-sm flex items-start gap-3"
              style={{ background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.2)" }}
            >
              <Lock className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--red)" }} />
              <div style={{ color: "var(--red)" }}>
                <p className="font-semibold mb-1">免费次数已用完，表单已锁定</p>
                <p className="text-xs">如需继续预约，请联系客服了解付费辅导方案。您仍可修改微信号/大学/学部以查询其他学部的剩余次数。</p>
              </div>
            </div>
          )}


          <form onSubmit={handleSubmitClick} className="space-y-5">

            <div className="rounded-2xl border p-4 flex items-start gap-3" style={{ background: "var(--red-soft)", borderColor: "rgba(222,53,11,0.16)" }}>
              <ShieldCheck className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: "var(--red)" }} />
              <div>
                <h2 className="text-sm font-bold" style={{ color: "var(--gray-900)" }}>已自动绑定学员与报考院校</h2>
                <p className="text-xs mt-1" style={{ color: "var(--gray-500)" }}>姓名、微信号、文理科、志望大学和学部来自登录学员资料与报考计划，不需要在面试辅导页重复填写。系统会自动读取正式面试日期，距面试日前 7 天内不可提交面试稿梳理或模拟面试预约。</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <InfoItem label="姓名" value={authLoading ? "读取中..." : formData.name || "未确认"} />
              <InfoItem label="绑定微信" value={authLoading ? "读取中..." : (formData.wechat?.startsWith("demo:") ? "演示账号" : formData.wechat || "未绑定")} />
              <InfoItem label="文理科" value={getSubjectLabel(user?.subject)} />
              <InfoItem label="志望大学" value={formData.university || "请从院校服务入口进入"} />
              <InfoItem label="报考学部/研究科" value={formData.faculty || "请从院校服务入口进入"} />

            </div>

            {/* 系统自动关联面试日期 */}
            {autoInterviewDate && (
              <div
                className="flex items-start gap-2.5 px-4 py-3 rounded-xl text-xs"
                style={{
                  background: isExpired ? "var(--red-soft)" : daysLeft !== null && daysLeft <= 14 ? "#FFFBEB" : "rgba(0,82,204,0.05)",
                  border: `1px solid ${isExpired ? "rgba(232,0,45,0.2)" : daysLeft !== null && daysLeft <= 14 ? "rgba(217,119,6,0.2)" : "rgba(0,82,204,0.15)"}`,
                }}
              >
                {isExpired ? (
                  <BanIcon className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "var(--red)" }} />
                ) : daysLeft !== null && daysLeft <= 14 ? (
                  <AlertTriangle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "#D97706" }} />
                ) : (
                  <Calendar className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "var(--blue)" }} />
                )}
                <div>
                  <span className="font-semibold" style={{ color: isExpired ? "var(--red)" : daysLeft !== null && daysLeft <= 14 ? "#92400E" : "var(--blue)" }}>
                    {isExpired
                      ? `预约截止 — ${daysLeft !== null && daysLeft < 0 ? "面试日期已过" : `剩余 ${daysLeft ?? 0} 天`}`
                      : `系统关联面试日期：${interviewDateStr}`
                    }
                  </span>
                  {isExpired ? (
                    <p className="mt-0.5" style={{ color: "var(--red)", opacity: 0.8 }}>
                      距离正式面试日期 7 天内或已截止，无法提交面试辅导预约。
                    </p>
                  ) : daysLeft !== null && daysLeft <= 14 ? (
                    <p className="mt-0.5" style={{ color: "#92400E" }}>距面试仅剩 <strong>{daysLeft} 天</strong>，请尽快完成预约。</p>
                  ) : (
                    <p className="mt-0.5" style={{ color: "var(--blue)", opacity: 0.8 }}>系统已关联面试日期；距正式面试日 7 天内不可提交预约。</p>
                  )}
                </div>
              </div>
            )}

            {/* ── 线上 / 线下 选择 ── */}
            <div>
              <label className="block text-xs font-semibold mb-2" style={{ color: "var(--gray-600)" }}>
                辅导方式 <span style={{ color: "var(--red)" }}>*</span>
                {formData.serviceType === "script" && (
                  <span className="ml-2 font-normal text-xs" style={{ color: "var(--gray-400)" }}>（面试稿梳理仅支持线下）</span>
                )}
              </label>

              {/* 面试稿梳理：固定线下，不可选择 */}
              {formData.serviceType === "script" ? (
                <div
                  className="flex items-center gap-3 p-3.5 rounded-xl"
                  style={{ background: "var(--blue-soft)", border: "1px solid var(--blue)", boxShadow: "0 0 0 3px rgba(0,82,204,0.1)" }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--blue)" }}>
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold" style={{ color: "var(--blue)" }}>线下</div>
                    <div className="text-xs" style={{ color: "var(--gray-400)" }}>到校面谈</div>
                  </div>
                  <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--blue)" }}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1.5 4L3.5 6L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              ) : (
                /* 模拟面试：可选线上线下 */
                <>
                  <div className="grid grid-cols-2 gap-3">
                    {([
                      { key: "online" as InterviewMode, icon: <Video className="w-4 h-4" />, label: "线上", sub: "Lark 视频会议", color: "var(--blue)", bg: "var(--blue-soft)" },
                      { key: "offline" as InterviewMode, icon: <MapPin className="w-4 h-4" />, label: "线下", sub: "到校面谈", color: "var(--blue)", bg: "var(--blue-soft)" },
                    ] as const).map((m) => {
                      const isSelected = formData.interviewMode === m.key;
                      return (
                        <div
                          key={m.key}
                          className="flex items-center gap-3 p-3.5 rounded-xl cursor-pointer transition-all duration-200"
                          style={{
                            background: isSelected ? m.bg : "var(--white)",
                            border: `1px solid ${isSelected ? m.color : "var(--gray-200)"}`,
                            boxShadow: isSelected ? `0 0 0 3px ${m.color}18` : "none",
                            opacity: isFull ? 0.5 : 1,
                            pointerEvents: isFull ? "none" : "auto",
                          }}
                          onClick={() => !isFull && setFormData({ ...formData, interviewMode: m.key })}
                        >
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: isSelected ? m.color : "var(--gray-100)", color: isSelected ? "#fff" : "var(--gray-400)" }}>
                            {m.icon}
                          </div>
                          <div>
                            <div className="text-sm font-semibold" style={{ color: isSelected ? m.color : "var(--gray-700)" }}>{m.label}</div>
                            <div className="text-xs" style={{ color: "var(--gray-400)" }}>{m.sub}</div>
                          </div>
                          {isSelected && (
                            <div className="ml-auto w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: m.color }}>
                              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                <path d="M1.5 4L3.5 6L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  {formData.interviewMode === "online" && (
                    <div className="mt-3 p-3 rounded-xl flex items-start gap-2.5 text-xs"
                      style={{ background: "var(--blue-soft)", border: "1px solid rgba(0,82,204,0.12)" }}>
                      <Video className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "var(--blue)" }} />
                      <span style={{ color: "var(--gray-700)" }}>
                        选择线上辅导后，面试辅导团队确认时间后将安排 <strong>Lark 视频会议</strong>，会议链接将在<strong>学员个人页面</strong>发布。仅需在浏览器中打开链接即可加入，<strong>无需下载任何软件</strong>。
                      </span>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* ── 可用时间段（日期+时段选择器）：4个必填，可继续追加 ── */}
            <div>
              <div className="mb-2">
                <label className="text-xs font-semibold" style={{ color: "var(--gray-600)" }}>
                  可用时间段 <span style={{ color: "var(--red)" }}>*</span>
                  <span className="font-normal ml-1" style={{ color: "var(--gray-400)" }}>（至少 {SLOTS_REQUIRED} 个必填，可继续添加更多时间段，越多越方便安排）</span>
                </label>
              </div>
              <div
                className="p-4 rounded-xl space-y-3"
                style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)" }}
              >
                <p className="text-xs" style={{ color: "var(--gray-400)" }}>
                  请至少填写 {SLOTS_REQUIRED} 个您方便的日期和时段；如可用时间更多，可点击下方加号继续添加，越多越方便安排。
                </p>
                {formData.timeSlots.map((slot, idx) => (
                  <div key={idx}>
                    {idx === SLOTS_REQUIRED && (
                      <div className="flex items-center gap-2 my-2">
                        <div className="flex-1 h-px" style={{ background: "var(--gray-200)" }} />
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--gray-100)", color: "var(--gray-400)" }}>追加时间段</span>
                        <div className="flex-1 h-px" style={{ background: "var(--gray-200)" }} />
                      </div>
                    )}
                    <TimeSlotRow
                      index={idx}
                      slot={slot}
                      onChange={(s) => updateSlot(idx, s)}
                      onRemove={idx >= SLOTS_REQUIRED ? () => removeSlot(idx) : undefined}
                      disabled={isFull}
                      required={idx < SLOTS_REQUIRED}
                      duplicateKey={(() => {
                        if (!slot.date || !slot.period) return undefined;
                        const key = `${slot.date}|${slot.period}`;
                        const firstIdx = formData.timeSlots.findIndex(s => s.date && s.period && `${s.date}|${s.period}` === key);
                        return firstIdx !== idx ? key : undefined;
                      })()}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addSlot}
                  disabled={isFull}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold rounded-xl transition-all"
                  style={{
                    border: "1px dashed var(--blue)",
                    background: "var(--white)",
                    color: "var(--blue)",
                    cursor: isFull ? "not-allowed" : "pointer",
                    opacity: isFull ? 0.5 : 1,
                  }}
                >
                  <Plus style={{ width: "1rem", height: "1rem" }} />
                  添加更多可用时间段
                </button>
              </div>
            </div>

            {/* 辅导类型说明 */}
            <div
              className="p-4 rounded-xl flex items-start gap-3"
              style={{ background: "var(--blue-soft)", border: "1px solid rgba(0,82,204,0.12)" }}
            >
              <Calendar className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--blue)" }} />
              <div className="text-xs" style={{ color: "var(--gray-700)" }}>
                {formData.serviceType === "script" && (
                  <p>
                    <strong>面试稿梳理：</strong>辅导团队将帮助您整理面试回答思路，梳理志望理由、研究计划等核心问题的回答逻辑。
                    <span className="font-semibold" style={{ color: "var(--red)" }}> 请务必在下方文本框中提交您的面试稿，方便辅导团队提前梳理。</span>
                  </p>
                )}
                {formData.serviceType === "mock" && (
                  <p>
                    <strong>模拟面试：</strong>辅导团队将模拟真实面试场景，进行全流程演练，并在结束后给出针对性改进建议。如有面试稿可在下方提交，方便辅导团队提前了解（可选）。
                  </p>
                )}
              </div>
            </div>

            {/* 面试稿文本框 */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                  <FileText style={{ width: "0.8rem", height: "0.8rem" }} />
                  面试稿内容
                  {formData.serviceType === "script" ? (
                    <span className="font-semibold" style={{ color: "var(--red)" }}>*（必填）</span>
                  ) : (
                    <span className="font-normal" style={{ color: "var(--gray-400)" }}>（可选，方便辅导团队提前了解）</span>
                  )}
                </span>
              </label>
              <textarea
                value={formData.scriptContent}
                onChange={(e) => setFormData({ ...formData, scriptContent: e.target.value })}
                rows={10}
                className="w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-all resize-y disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  ...inputBase,
                  borderColor: formData.serviceType === "script" && formData.scriptContent.trim().length === 0
                    ? "rgba(232,0,45,0.3)" : "var(--gray-200)",
                }}
                onFocus={onFocus}
                onBlur={onBlur}
                placeholder={
                  formData.serviceType === "script"
                    ? "【必填】请在此处粘贴或输入您的面试稿内容，不接受文件上传..."
                    : "【可选】如有面试稿，请在此处粘贴或输入..."
                }
                disabled={isFull}
              />
              <div className="mt-2 flex justify-between items-center">
                <span className="text-xs" style={{ color: "var(--gray-400)" }}>
                  {formData.scriptContent.length === 0
                    ? (formData.serviceType === "script"
                      ? <span style={{ color: "var(--red)" }}>面试稿梳理服务必须提交面试稿</span>
                      : "可选，不提交也可预约")
                    : <><strong>{formData.scriptContent.length}</strong> 字</>}
                </span>
              </div>
            </div>

            {/* 备注 */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>备注说明</label>
              <textarea value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3} className="w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                style={inputBase} onFocus={onFocus} onBlur={onBlur}
                placeholder="如有特殊要求或想重点练习的问题请在此说明..."
                disabled={isFull} />
            </div>

            {/* 服务规则提示条（点击查看弹窗） */}
            <div
              className="flex items-center gap-3 p-3.5 rounded-xl cursor-pointer transition-all"
              style={{
                background: agreedToRules ? "#F0FDF4" : "var(--gray-50)",
                border: `1px solid ${agreedToRules ? "rgba(22,163,74,0.3)" : "var(--gray-200)"}`,
              }}
              onClick={() => !agreedToRules && setShowRulesModal(true)}
            >
              {agreedToRules ? (
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#16A34A" }} />
              ) : (
                <ShieldCheck className="w-4 h-4 flex-shrink-0" style={{ color: "var(--gray-400)" }} />
              )}
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold" style={{ color: agreedToRules ? "#16A34A" : "var(--gray-700)" }}>
                  {agreedToRules ? "已同意服务规则与受理条件" : "提交前需阅读并同意服务规则"}
                </span>
                {!agreedToRules && (
                  <p className="text-xs mt-0.5" style={{ color: "var(--gray-400)" }}>点击提交按钮后将弹出规则说明，同意后自动提交</p>
                )}
              </div>
              {!agreedToRules && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg flex-shrink-0"
                  style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                  查看规则
                </span>
              )}
            </div>

            {/* 错误提示 */}
            {submitError && (
              <div
                className="flex items-center gap-2 p-3 rounded-xl text-sm"
                style={{ background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.2)", color: "var(--red)" }}
              >
                <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                {submitError}
              </div>
            )}

            {/* 提交按钮 */}
            <button
              type="submit"
              disabled={submitting || isFull || isExpired}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: (isFull || isExpired) ? "var(--gray-200)" : "var(--blue)",
                color: (isFull || isExpired) ? "var(--gray-400)" : "#fff",
              }}
            >
              {isExpired ? (
                <><BanIcon className="w-4 h-4" />已截止或7天内，请预约其他大学</>
              ) : isFull ? (
                <><Lock className="w-4 h-4" />免费次数已用完</>
              ) : submitting ? (
                <><div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />提交中...</>
              ) : (
                <><Send className="w-4 h-4" />提交预约申请</>
              )}
            </button>
          </form>
        </div>

        {/* ── 页脚链接 ── */}
        <div className="pt-2 pb-6 grid grid-cols-2 md:grid-cols-3 gap-2">
          {[
            { label: "院校库搜索", href: "/universities" },
            { label: "EJU / JLPT 考试指南", href: "/exams" },
            { label: "出愿时间表", href: "/schedule" },
            { label: "出愿准备清单", href: "/checklist" },
            { label: "志望理由书修改服务", href: "/writing-service" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs py-2.5 px-3 rounded-xl text-center transition-all"
              style={{ border: "1px solid var(--gray-200)", color: "var(--blue)", background: "var(--white)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--blue-soft)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--white)"; }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
