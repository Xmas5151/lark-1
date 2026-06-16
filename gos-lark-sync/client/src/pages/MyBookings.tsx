// 我的预约 — 学生端查看已提交的面试辅导预约记录和志望理由书修改申请
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import {
  Calendar, Clock, MessageSquare, FileText, ChevronDown, ChevronUp,
  Video, MapPin, ExternalLink, AlertCircle, CheckCircle2, Loader2,
  User, Phone, BookOpen, ClipboardList, Zap, Send
} from "lucide-react";

// ─── 状态配置 ─────────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; border: string; dot: string }> = {
  pending:   { label: "待处理", color: "#92400E", bg: "#FFFBEB", border: "#FDE68A", dot: "#D97706" },
  reviewing: { label: "处理中", color: "#1D4ED8", bg: "#EFF6FF", border: "#BFDBFE", dot: "#3B82F6" },
  done:      { label: "已完成", color: "#166534", bg: "#F0FDF4", border: "#BBF7D0", dot: "#22C55E" },
};

// ─── 工具函数 ─────────────────────────────────────────────────────────────────
function daysUntil(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr + "T00:00:00");
  if (isNaN(target.getTime())) return null;
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr: string | Date): string {
  if (!dateStr) return "—";
  const d = typeof dateStr === "string" ? new Date(dateStr) : dateStr;
  return d.toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });
}

// ─── 倒计时 Badge ─────────────────────────────────────────────────────────────
function CountdownBadge({ date }: { date: string }) {
  const days = daysUntil(date);
  if (days === null) return null;
  if (days < 0) return (
    <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#F3F4F6", color: "#9CA3AF", fontWeight: 600 }}>已过</span>
  );
  if (days === 0) return (
    <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#FEF2F2", color: "#EF4444", fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace" }}>今日</span>
  );
  if (days <= 7) return (
    <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#FEF2F2", color: "#EF4444", fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace" }}>还剩 {days} 天</span>
  );
  if (days <= 30) return (
    <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#FFFBEB", color: "#D97706", fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace" }}>还剩 {days} 天</span>
  );
  return (
    <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#EFF6FF", color: "#3B82F6", fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace" }}>还剩 {days} 天</span>
  );
}

// ─── 面试预约卡片 ─────────────────────────────────────────────────────────────
type Booking = {
  id: number;
  name: string;
  wechat: string;
  phone: string;
  university: string;
  faculty: string;
  interviewDate: string;
  coachingDate: string;
  serviceType: string;
  scriptContent?: string | null;
  notes?: string | null;
  interviewMode: string;
  availableTimes: string[];
  larkMeetingUrl?: string | null;
  isPaid: number;
  status: string;
  adminNotes?: string | null;
  createdAt: Date;
};

function BookingCard({ booking, index, total }: { booking: Booking; index: number; total: number }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
  const isOnline = !booking.interviewMode || booking.interviewMode === "online";
  const serviceLabel = booking.serviceType === "script" ? "面试稿梳理" : "模拟面试";

  return (
    <div style={{
      borderRadius: "0.875rem",
      overflow: "hidden",
      background: "#FFFFFF",
      border: "1px solid #E5E7EB",
      boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
    }}>
      {/* 顶部色条 */}
      <div style={{
        height: "3px",
        background: booking.status === "done"
          ? "linear-gradient(90deg, #22C55E 0%, transparent 100%)"
          : booking.status === "reviewing"
            ? "linear-gradient(90deg, #3B82F6 0%, transparent 100%)"
            : "linear-gradient(90deg, #D97706 0%, transparent 100%)"
      }} />

      <div onClick={() => setExpanded(v => !v)} style={{
        padding: "1.25rem 1.5rem", cursor: "pointer",
        display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem",
        background: expanded ? "#F9FAFB" : "#FFFFFF", transition: "background 0.15s ease",
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
            <span style={{
              width: "1.5rem", height: "1.5rem", borderRadius: "50%",
              background: "#EFF6FF", color: "#2563EB",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.7rem", fontWeight: 700, flexShrink: 0,
            }}>{total - index}</span>
            <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "#111827" }}>{serviceLabel}</span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "0.3rem",
              fontSize: "0.72rem", padding: "0.15rem 0.55rem", borderRadius: "999px",
              background: status.bg, color: status.color, border: `1px solid ${status.border}`, fontWeight: 600,
            }}>
              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: status.dot, flexShrink: 0 }} />
              {status.label}
            </span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "0.25rem",
              fontSize: "0.72rem", padding: "0.15rem 0.55rem", borderRadius: "999px",
              background: isOnline ? "#EFF6FF" : "#F0FDF4",
              color: isOnline ? "#1D4ED8" : "#166534",
              border: `1px solid ${isOnline ? "#BFDBFE" : "#BBF7D0"}`, fontWeight: 600,
            }}>
              {isOnline ? <Video size={10} /> : <MapPin size={10} />}
              {isOnline ? "线上" : "线下"}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.83rem", color: "#6B7280", marginBottom: "0.4rem" }}>
            <BookOpen size={13} style={{ flexShrink: 0 }} />
            <span style={{ fontWeight: 600, color: "#374151" }}>{booking.university}</span>
            <span style={{ color: "#D1D5DB" }}>·</span>
            <span>{booking.faculty}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "#9CA3AF", flexWrap: "wrap" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Calendar size={12} />
              正式面试：<span style={{ color: "#374151", fontWeight: 600 }}>{booking.interviewDate || "—"}</span>
            </span>
            {booking.interviewDate && <CountdownBadge date={booking.interviewDate} />}
            <span style={{ color: "#D1D5DB" }}>·</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Clock size={12} />提交于 {formatDate(booking.createdAt)}
            </span>
          </div>
        </div>
        <div style={{ flexShrink: 0, color: "#9CA3AF", marginTop: "0.2rem" }}>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>

      {expanded && (
        <div style={{ borderTop: "1px solid #F3F4F6", padding: "1.25rem 1.5rem", background: "#FAFAFA", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {isOnline && booking.larkMeetingUrl && (
            <div style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem", background: "#EFF6FF", border: "1px solid #BFDBFE", display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Video size={18} style={{ color: "#2563EB", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#1D4ED8", marginBottom: "0.2rem" }}>Lark 会议链接</div>
                <a href={booking.larkMeetingUrl} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                  style={{ fontSize: "0.82rem", color: "#2563EB", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.3rem", wordBreak: "break-all" }}>
                  {booking.larkMeetingUrl}<ExternalLink size={12} style={{ flexShrink: 0 }} />
                </a>
              </div>
            </div>
          )}
          {isOnline && !booking.larkMeetingUrl && (
            <div style={{ padding: "0.75rem 1rem", borderRadius: "0.75rem", background: "#FFFBEB", border: "1px solid #FDE68A", display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.82rem", color: "#92400E" }}>
              <AlertCircle size={15} style={{ flexShrink: 0, color: "#D97706" }} />
              辅导时间确认后，机构将通过微信发送 Lark 会议链接
            </div>
          )}
          {booking.adminNotes && (
            <div style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem", background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.72rem", fontWeight: 700, color: "#166534", marginBottom: "0.4rem" }}>
                <CheckCircle2 size={13} />机构回复
              </div>
              <div style={{ fontSize: "0.83rem", color: "#374151", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{booking.adminNotes}</div>
            </div>
          )}
          {booking.availableTimes.length > 0 && (
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#6B7280", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <ClipboardList size={13} />您提交的可用时间段
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                {booking.availableTimes.map((t: string, i: number) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.4rem 0.75rem", borderRadius: "0.5rem", background: "#FFFFFF", border: "1px solid #E5E7EB", fontSize: "0.82rem", color: "#374151" }}>
                    <span style={{ width: "1.2rem", height: "1.2rem", borderRadius: "50%", background: "#EFF6FF", color: "#2563EB", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.62rem", fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                    {t}
                  </div>
                ))}
              </div>
            </div>
          )}
          {booking.scriptContent && (
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#6B7280", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <FileText size={13} />已提交的面试稿
                <span style={{ fontSize: "0.68rem", color: "#9CA3AF", fontWeight: 400 }}>（{booking.scriptContent.length} 字）</span>
              </div>
              <div style={{ padding: "0.75rem 1rem", borderRadius: "0.625rem", background: "#FFFFFF", border: "1px solid #E5E7EB", fontSize: "0.82rem", color: "#374151", lineHeight: 1.7, whiteSpace: "pre-wrap", maxHeight: "12rem", overflowY: "auto" }}>
                {booking.scriptContent}
              </div>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
            {[
              { icon: User, label: "姓名", value: booking.name },
              { icon: Phone, label: "联系方式", value: booking.phone },
              { icon: MapPin, label: "辅导方式", value: isOnline ? "线上（Lark 视频会议）" : "线下（到校面谈）" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={{ padding: "0.5rem 0.75rem", borderRadius: "0.5rem", background: "#FFFFFF", border: "1px solid #E5E7EB", fontSize: "0.78rem" }}>
                <div style={{ color: "#9CA3AF", marginBottom: "0.15rem", display: "flex", alignItems: "center", gap: "0.25rem" }}><Icon size={11} />{label}</div>
                <div style={{ color: "#374151", fontWeight: 600 }}>{value}</div>
              </div>
            ))}
            {booking.notes && (
              <div style={{ padding: "0.5rem 0.75rem", borderRadius: "0.5rem", background: "#FFFFFF", border: "1px solid #E5E7EB", fontSize: "0.78rem", gridColumn: "span 2" }}>
                <div style={{ color: "#9CA3AF", marginBottom: "0.15rem" }}>备注</div>
                <div style={{ color: "#374151" }}>{booking.notes}</div>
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
  id: number;
  name: string;
  wechat: string;
  phone: string;
  university: string;
  faculty: string;
  deadline: string;
  serviceType: string;
  essayContent: string;
  notes: string | null;
  isPaid: number;
  status: "pending" | "reviewing" | "done";
  adminNotes: string | null;
  createdAt: Date;
};

function WritingCard({ writing, index, total }: { writing: Writing; index: number; total: number }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[writing.status] ?? STATUS_CONFIG.pending;
  const isUrgent = writing.serviceType === "urgent";
  const deadlineDays = writing.deadline ? daysUntil(writing.deadline) : null;

  return (
    <div style={{
      borderRadius: "0.875rem", overflow: "hidden",
      background: "#FFFFFF", border: "1px solid #E5E7EB",
      boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
    }}>
      {/* 顶部色条 */}
      <div style={{
        height: "3px",
        background: writing.status === "done"
          ? "linear-gradient(90deg, #22C55E 0%, transparent 100%)"
          : writing.status === "reviewing"
            ? "linear-gradient(90deg, #3B82F6 0%, transparent 100%)"
            : isUrgent
              ? "linear-gradient(90deg, #EF4444 0%, transparent 100%)"
              : "linear-gradient(90deg, #D97706 0%, transparent 100%)"
      }} />

      <div onClick={() => setExpanded(v => !v)} style={{
        padding: "1.25rem 1.5rem", cursor: "pointer",
        display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem",
        background: expanded ? "#F9FAFB" : "#FFFFFF", transition: "background 0.15s ease",
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
            <span style={{
              width: "1.5rem", height: "1.5rem", borderRadius: "50%",
              background: "#FFFBEB", color: "#D97706",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.7rem", fontWeight: 700, flexShrink: 0,
            }}>{total - index}</span>
            <span style={{ fontWeight: 700, fontSize: "0.95rem", color: "#111827" }}>志望理由书修改</span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "0.3rem",
              fontSize: "0.72rem", padding: "0.15rem 0.55rem", borderRadius: "999px",
              background: status.bg, color: status.color, border: `1px solid ${status.border}`, fontWeight: 600,
            }}>
              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: status.dot, flexShrink: 0 }} />
              {status.label}
            </span>
            {/* 套餐类型 */}
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "0.25rem",
              fontSize: "0.72rem", padding: "0.15rem 0.55rem", borderRadius: "999px",
              background: isUrgent ? "#FEF2F2" : "#F0FDF4",
              color: isUrgent ? "#DC2626" : "#166534",
              border: `1px solid ${isUrgent ? "#FECACA" : "#BBF7D0"}`, fontWeight: 600,
            }}>
              {isUrgent ? <Zap size={10} /> : <Send size={10} />}
              {isUrgent ? "加急" : "普通"}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.83rem", color: "#6B7280", marginBottom: "0.4rem" }}>
            <BookOpen size={13} style={{ flexShrink: 0 }} />
            <span style={{ fontWeight: 600, color: "#374151" }}>{writing.university}</span>
            <span style={{ color: "#D1D5DB" }}>·</span>
            <span>{writing.faculty}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8rem", color: "#9CA3AF", flexWrap: "wrap" }}>
            {writing.deadline && (
              <>
                <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  <Calendar size={12} />
                  报名截止：<span style={{ color: "#374151", fontWeight: 600 }}>{writing.deadline}</span>
                </span>
                {deadlineDays !== null && deadlineDays >= 0 && (
                  <span style={{
                    fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", fontWeight: 600,
                    background: deadlineDays <= 7 ? "#FEF2F2" : deadlineDays <= 14 ? "#FFFBEB" : "#EFF6FF",
                    color: deadlineDays <= 7 ? "#EF4444" : deadlineDays <= 14 ? "#D97706" : "#3B82F6",
                  }}>还剩 {deadlineDays} 天</span>
                )}
                {deadlineDays !== null && deadlineDays < 0 && (
                  <span style={{ fontSize: "0.7rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#F3F4F6", color: "#9CA3AF", fontWeight: 600 }}>已截止</span>
                )}
                <span style={{ color: "#D1D5DB" }}>·</span>
              </>
            )}
            <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Clock size={12} />提交于 {formatDate(writing.createdAt)}
            </span>
          </div>
        </div>
        <div style={{ flexShrink: 0, color: "#9CA3AF", marginTop: "0.2rem" }}>
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </div>

      {expanded && (
        <div style={{ borderTop: "1px solid #F3F4F6", padding: "1.25rem 1.5rem", background: "#FAFAFA", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {writing.adminNotes && (
            <div style={{ padding: "0.875rem 1rem", borderRadius: "0.75rem", background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.72rem", fontWeight: 700, color: "#166534", marginBottom: "0.4rem" }}>
                <CheckCircle2 size={13} />机构回复
              </div>
              <div style={{ fontSize: "0.83rem", color: "#374151", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>{writing.adminNotes}</div>
            </div>
          )}
          {writing.essayContent && (
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#6B7280", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <FileText size={13} />已提交的志望理由书
                <span style={{ fontSize: "0.68rem", color: "#9CA3AF", fontWeight: 400 }}>（{writing.essayContent.length} 字）</span>
              </div>
              <div style={{ padding: "0.75rem 1rem", borderRadius: "0.625rem", background: "#FFFFFF", border: "1px solid #E5E7EB", fontSize: "0.82rem", color: "#374151", lineHeight: 1.7, whiteSpace: "pre-wrap", maxHeight: "12rem", overflowY: "auto" }}>
                {writing.essayContent}
              </div>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
            {[
              { icon: User, label: "姓名", value: writing.name },
              { icon: Phone, label: "联系方式", value: writing.phone },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={{ padding: "0.5rem 0.75rem", borderRadius: "0.5rem", background: "#FFFFFF", border: "1px solid #E5E7EB", fontSize: "0.78rem" }}>
                <div style={{ color: "#9CA3AF", marginBottom: "0.15rem", display: "flex", alignItems: "center", gap: "0.25rem" }}><Icon size={11} />{label}</div>
                <div style={{ color: "#374151", fontWeight: 600 }}>{value}</div>
              </div>
            ))}
            {writing.notes && (
              <div style={{ padding: "0.5rem 0.75rem", borderRadius: "0.5rem", background: "#FFFFFF", border: "1px solid #E5E7EB", fontSize: "0.78rem", gridColumn: "span 2" }}>
                <div style={{ color: "#9CA3AF", marginBottom: "0.15rem" }}>备注</div>
                <div style={{ color: "#374151" }}>{writing.notes}</div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── 主页面 ───────────────────────────────────────────────────────────────────
export default function MyBookings() {
  const { user, loading: authLoading, isAuthenticated } = useAuth({ redirectOnUnauthenticated: true });
  const submitted = isAuthenticated ? (user?.openId ?? "已登录") : "";

  const { data, isLoading, error, refetch } = trpc.student.myBookings.useQuery(
    {},
    { enabled: isAuthenticated }
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    void refetch();
  };

  const interviewData = data?.interviews ?? [];
  const writingData = data?.writings ?? [];
  const scriptBookings = interviewData.filter(b => b.serviceType === "script");
  const mockBookings = interviewData.filter(b => b.serviceType === "mock");
  const totalCount = interviewData.length + writingData.length;
  const doneCount = [...interviewData, ...writingData].filter(b => b.status === "done").length;

  return (
    <div style={{ minHeight: "100vh", background: "#F9FAFB", paddingBottom: "4rem" }}>
      {/* 页头 */}
      <div style={{ background: "#FFFFFF", borderBottom: "1px solid #E5E7EB", padding: "2.5rem 1.5rem 2rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
            <div style={{
              width: "2.25rem", height: "2.25rem", borderRadius: "0.625rem",
              background: "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <ClipboardList size={16} style={{ color: "#FFFFFF" }} />
            </div>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#111827", margin: 0, letterSpacing: "-0.02em" }}>
              我的预约
            </h1>
          </div>
          <p style={{ fontSize: "0.88rem", color: "#6B7280", margin: 0 }}>
            输入您的微信号，查看已提交的面试辅导预约及志望理由书修改申请。
          </p>
        </div>
      </div>

      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        {/* 微信号查询表单 */}
        <form onSubmit={handleSearch} style={{ marginBottom: "2rem" }}>
          <div style={{
            display: "flex", gap: "0.75rem",
            background: "#FFFFFF", border: "1px solid #E5E7EB",
            borderRadius: "0.875rem", padding: "1.25rem 1.5rem",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 700, color: "#374151", marginBottom: "0.4rem" }}>当前登录账号</label>
              <input
                type="text"
                value={user?.name || user?.openId || ""}
                readOnly
                placeholder="登录后自动识别"
                style={{
                  width: "100%", padding: "0.6rem 0.875rem",
                  border: "1px solid #D1D5DB", borderRadius: "0.5rem",
                  fontSize: "0.9rem", color: "#111827", outline: "none",
                  background: "#FAFAFA", boxSizing: "border-box", transition: "border-color 0.15s",
                }}
              />
            </div>
            <div style={{ display: "flex", alignItems: "flex-end" }}>
              <button
                type="submit"
                disabled={authLoading || !isAuthenticated}
                style={{
                  padding: "0.6rem 1.5rem",
                  background: isAuthenticated ? "#2563EB" : "#E5E7EB",
                  color: isAuthenticated ? "#FFFFFF" : "#9CA3AF",
                  border: "none", borderRadius: "0.5rem",
                  fontSize: "0.88rem", fontWeight: 700, cursor: isAuthenticated ? "pointer" : "not-allowed",
                  transition: "background 0.15s, transform 0.1s", whiteSpace: "nowrap",
                }}
                onMouseDown={e => { if (isAuthenticated) (e.currentTarget.style.transform = "scale(0.97)"); }}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
              >
                刷新
              </button>
            </div>
          </div>
        </form>

        {/* 加载中 */}
        {isLoading && (
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "3rem 0", gap: "0.75rem", color: "#6B7280" }}>
            <Loader2 size={20} style={{ animation: "spin 1s linear infinite" }} />
            <span style={{ fontSize: "0.9rem" }}>查询中…</span>
          </div>
        )}

        {/* 错误 */}
        {error && (
          <div style={{ padding: "1rem 1.25rem", borderRadius: "0.75rem", background: "#FEF2F2", border: "1px solid #FECACA", color: "#991B1B", fontSize: "0.88rem" }}>
            查询失败：{error.message}
          </div>
        )}

        {/* 无结果 */}
        {submitted && !isLoading && data && totalCount === 0 && (
          <div style={{ textAlign: "center", padding: "3rem 0" }}>
            <ClipboardList size={40} style={{ margin: "0 auto 1rem", color: "#D1D5DB" }} />
            <p style={{ fontSize: "0.95rem", color: "#6B7280", margin: 0 }}>未找到微信号「{submitted}」的预约记录</p>
            <p style={{ fontSize: "0.82rem", color: "#9CA3AF", marginTop: "0.4rem" }}>请确认微信号与提交时一致</p>
          </div>
        )}

        {/* 预约列表 */}
        {data && totalCount > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {/* 统计卡片 */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.75rem" }}>
              {[
                { label: "全部预约", value: totalCount, icon: ClipboardList, color: "#2563EB", bg: "#EFF6FF" },
                { label: "面试辅导", value: interviewData.length, icon: MessageSquare, color: "#7C3AED", bg: "#F5F3FF" },
                { label: "志望理由书", value: writingData.length, icon: FileText, color: "#D97706", bg: "#FFFBEB" },
                { label: "已完成", value: doneCount, icon: CheckCircle2, color: "#059669", bg: "#ECFDF5" },
              ].map(({ label, value, icon: Icon, color, bg }) => (
                <div key={label} style={{
                  padding: "0.875rem 1rem", borderRadius: "0.75rem",
                  background: "#FFFFFF", border: "1px solid #E5E7EB",
                  display: "flex", alignItems: "center", gap: "0.625rem",
                }}>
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

            {/* ── 面试辅导预约 ── */}
            {interviewData.length > 0 && (
              <section>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.875rem" }}>
                  <MessageSquare size={16} style={{ color: "#7C3AED" }} />
                  <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", margin: 0 }}>面试辅导预约</h2>
                  <span style={{ fontSize: "0.75rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#F5F3FF", color: "#7C3AED", fontWeight: 600 }}>{interviewData.length} 条</span>
                </div>
                {scriptBookings.length > 0 && (
                  <div style={{ marginBottom: "1rem" }}>
                    <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#6B7280", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                      <FileText size={13} style={{ color: "#7C3AED" }} />面试稿梳理
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {scriptBookings.map((b, i) => (
                        <BookingCard key={b.id} booking={b as Booking} index={i} total={scriptBookings.length} />
                      ))}
                    </div>
                  </div>
                )}
                {mockBookings.length > 0 && (
                  <div>
                    <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#6B7280", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                      <MessageSquare size={13} style={{ color: "#059669" }} />模拟面试
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                      {mockBookings.map((b, i) => (
                        <BookingCard key={b.id} booking={b as Booking} index={i} total={mockBookings.length} />
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ── 志望理由书修改申请 ── */}
            {writingData.length > 0 && (
              <section>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.875rem" }}>
                  <FileText size={16} style={{ color: "#D97706" }} />
                  <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "#111827", margin: 0 }}>志望理由书修改申请</h2>
                  <span style={{ fontSize: "0.75rem", padding: "0.1rem 0.5rem", borderRadius: "999px", background: "#FFFBEB", color: "#D97706", fontWeight: 600 }}>{writingData.length} 条</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {writingData.map((w, i) => (
                    <WritingCard key={w.id} writing={w} index={i} total={writingData.length} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
