// 志望理由书修改服务
// 文本框直接输入内容，不接受文件上传
// 普通修改：每个学员+大学+学部组合限2次免费修改；同时每位学员最多3个普通修改进行中，完成后释放名额
// 普通修改：距出愿截止日 7 天内或已截止不可提交
// 加急修改：距出愿截止日 3 天内或已截止不可提交，点击锁头解锁后上传缴费截图并填写志望理由书提交

import { useState, useEffect } from "react";
import {
  FileText, Clock, AlertTriangle, CheckCircle2, Send,
  Zap, Info, Lock, Unlock, BanIcon, ShieldCheck, PartyPopper, Upload, X, ArrowRight, ArrowLeft
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import type { AdmissionEvent, FacultySchedule } from "@/data/admissionSchedule";
import { useAdmissionScheduleData } from "@/hooks/useLarkData";

interface FormData {
  name: string; wechat: string;
  university: string; faculty: string;
  essayContent: string; notes: string;
}

const FREE_WRITING_LIMIT = 2;
const ACTIVE_NORMAL_WRITING_LIMIT = 3;
const getSubjectLabel = (subject?: string | null) => subject === "science" ? "理科" : subject === "liberal_arts" ? "文科" : "未确认";
const getUrlParam = (key: string) => typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get(key)?.trim() ?? "";
const DEADLINE_DAYS_NORMAL = 7;
const DEADLINE_DAYS_URGENT = 3;

function calcWorkdaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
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
const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  e.target.style.borderColor = "var(--blue)";
  e.target.style.boxShadow = "0 0 0 3px rgba(0,82,204,0.08)";
};
const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  e.target.style.borderColor = "var(--gray-200)";
  e.target.style.boxShadow = "none";
};

function calcDaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.floor((target.getTime() - today.getTime()) / 86400000);
}

function getUniversitiesWithDeadline(admissionEvents: AdmissionEvent[]): string[] {
  const names = new Set<string>();
  admissionEvents.forEach(ev => {
    if (ev.applicationEndOnline) names.add(ev.university);
  });
  return Array.from(names).sort();
}

function getFacultiesForUniversity(admissionEvents: AdmissionEvent[], university: string): string[] {
  const ev = admissionEvents.find(e => e.university === university);
  if (!ev) return [];
  return ev.faculties
    .map(f => f.faculty)
    .filter((v, i, a) => a.indexOf(v) === i);
}

function getApplicationDeadline(admissionEvents: AdmissionEvent[], university: string): string {
  const ev = admissionEvents.find(e => e.university === university);
  const candidates = [ev?.applicationEndOnline, ev?.applicationEndDoc].filter(Boolean) as string[];
  if (candidates.length === 0) return "";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return candidates
    .map(value => {
      const target = new Date(value);
      target.setHours(0, 0, 0, 0);
      return { value, days: Math.floor((target.getTime() - today.getTime()) / 86400000) };
    })
    .sort((a, b) => {
      if (a.days >= 0 && b.days < 0) return -1;
      if (a.days < 0 && b.days >= 0) return 1;
      return a.days >= 0 ? a.days - b.days : b.days - a.days;
    })[0].value;
}

function checkDeadline(deadlineStr: string): {
  normalExpired: boolean;
  urgentExpired: boolean;
  bothExpired: boolean;
  daysLeft: number | null;
  workdaysLeft: number | null;
  deadlineDateStr: string;
} {
  if (!deadlineStr) return { normalExpired: false, urgentExpired: false, bothExpired: false, daysLeft: null, workdaysLeft: null, deadlineDateStr: "" };
  const daysLeft = calcDaysLeft(deadlineStr);
  const workdaysLeft = calcWorkdaysLeft(deadlineStr);
  const normalExpired = daysLeft !== null && daysLeft <= DEADLINE_DAYS_NORMAL;
  const urgentExpired = daysLeft !== null && daysLeft <= DEADLINE_DAYS_URGENT;
  const bothExpired = normalExpired && urgentExpired;
  const deadlineDateStr = new Date(deadlineStr).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" });
  return { normalExpired, urgentExpired, bothExpired, daysLeft, workdaysLeft, deadlineDateStr };
}

// ── 加急修改解锁弹窗（缴费截图上传 + 志望理由书填写 合并流程）──
function UrgentUnlockModal({
  formData,
  onSubmit,
  onClose,
}: {
  formData: FormData;
  onSubmit: (screenshotUrl: string, essayContent: string, notes: string) => void;
  onClose: () => void;
}) {
  const [urgentStep, setUrgentStep] = useState<1 | 2>(1); // 1=缴费截图, 2=填写文书
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [readConfirmed, setReadConfirmed] = useState(false);
  const [essayContent, setEssayContent] = useState("");
  const [notes, setNotes] = useState("");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.55)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden flex flex-col"
        style={{ background: "var(--white)", maxHeight: "92vh", boxShadow: "0 24px 64px rgba(0,0,0,0.22)" }}
      >
        {/* 弹窗头部 */}
        <div className="px-6 pt-6 pb-4 flex-shrink-0 flex items-start justify-between" style={{ borderBottom: "1px solid var(--gray-100)" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#FFFBEB" }}>
              <Zap className="w-5 h-5" style={{ color: "#D97706" }} />
            </div>
            <div>
              <h2 className="text-base font-bold" style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
                加急修改 — {urgentStep === 1 ? "缴费截图上传" : "填写志望理由书"}
              </h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--gray-400)" }}>
                {urgentStep === 1 ? "上传付款截图后，直接填写并提交文书" : "上传截图已完成，请填写志望理由书内容"}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all" style={{ color: "var(--gray-400)" }}>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 步骤指示器 */}
        <div className="px-6 pt-4 pb-2 flex-shrink-0 flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${urgentStep === 1 ? 'text-white' : 'text-gray-400'}`}
            style={{ background: urgentStep === 1 ? "#D97706" : "var(--gray-100)" }}>
            <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
              style={{ background: urgentStep === 1 ? "rgba(255,255,255,0.25)" : "transparent" }}>1</span>
            缴费截图
          </div>
          <div className="h-px w-6 bg-gray-200" />
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${urgentStep === 2 ? 'text-white' : 'text-gray-400'}`}
            style={{ background: urgentStep === 2 ? "#D97706" : "var(--gray-100)" }}>
            <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px]"
              style={{ background: urgentStep === 2 ? "rgba(255,255,255,0.25)" : "transparent" }}>2</span>
            填写文书
          </div>
        </div>

        {/* 内容区 */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {urgentStep === 1 ? (
            <>
              {/* 费用说明 */}
              <div className="p-4 rounded-xl" style={{ background: "#FFFBEB", border: "1px solid rgba(217,119,6,0.25)" }}>
                <p className="text-xs font-semibold mb-2.5 tracking-wider" style={{ color: "#D97706" }}>加急修改服务</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span style={{ color: "#92400E" }}>服务费用</span><span className="font-bold" style={{ color: "#78350F" }}>¥5,000 / 篇</span></div>
                  <div className="flex justify-between"><span style={{ color: "#92400E" }}>交付时间</span><span className="font-bold" style={{ color: "#78350F" }}>缴费审核通过后的3个工作日内</span></div>
                  <p className="text-xs font-bold mt-2" style={{ color: "#B45309" }}>* 支付成功后不可退款，请确认后付款。</p>
                </div>
              </div>

              {/* 缴费方式 */}
              <div>
                <p className="text-xs font-semibold mb-3 tracking-wider" style={{ color: "var(--blue)" }}>缴费方式</p>
                <div className="grid grid-cols-1 gap-3">
                  <div className="p-3 rounded-xl" style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}>
                    <p className="text-sm font-semibold mb-1">1. 线下现金支付</p>
                    <p className="text-xs" style={{ color: "var(--gray-500)" }}>前台支付 ¥5,000 并拍摄收据照片上传。</p>
                  </div>
                  <div className="p-3 rounded-xl" style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}>
                    <p className="text-sm font-semibold mb-1">2. 联系客服付款</p>
                    <p className="text-xs" style={{ color: "var(--gray-500)" }}>联系客服完成线上付款并保存截图上传。</p>
                  </div>
                </div>
              </div>

              {/* 上传截图 */}
              <div>
                <p className="text-xs font-semibold mb-2" style={{ color: "var(--gray-700)" }}>上传付款截图 <span style={{ color: "var(--red)" }}>*</span></p>
                {screenshotUrl ? (
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <img src={screenshotUrl} className="rounded-xl object-cover w-[120px] h-[120px]" style={{ border: "2px solid #16A34A" }} />
                      <button onClick={() => setScreenshotUrl(null)} className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white" style={{ background: "var(--red)" }}><X className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="pt-1"><p className="text-sm font-semibold text-green-600">上传成功</p><p className="text-xs text-gray-400 mt-1">点击下一步填写志望理由书</p></div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center gap-2 rounded-xl cursor-pointer" style={{ height: 120, border: "2px dashed rgba(217,119,6,0.4)", background: "#FFFBEB" }}>
                    <input type="file" accept="image/*" className="hidden" disabled={uploading} onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      setUploading(true);
                      try {
                        const fd = new FormData();
                        fd.append("file", file);
                        const resp = await fetch("/api/upload-payment", { method: "POST", body: fd });
                        const json = await resp.json();
                        if (!resp.ok || !json.url) throw new Error(json.error || "上传失败");
                        setScreenshotUrl(json.url);
                      } catch (err: any) { setUploadError(err?.message || "上传失败"); } finally { setUploading(false); }
                    }} />
                    {uploading ? <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" /> : <><Upload className="w-5 h-5 text-amber-600" /><span className="text-xs text-amber-700">点击上传截图</span></>}
                  </label>
                )}
                {uploadError && <p className="text-xs mt-1 text-red-500">{uploadError}</p>}
              </div>

              {/* 确认勾选 */}
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={readConfirmed} onChange={(e) => setReadConfirmed(e.target.checked)} className="mt-0.5 w-4 h-4 rounded" />
                <span className="text-xs text-gray-600">我已确认支付信息，理解加急修改需审核通过后才能修改。</span>
              </label>
            </>
          ) : (
            <>
              {/* 已上传截图提示 */}
              <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
                <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                <p className="text-xs text-green-700 font-semibold">缴费截图已上传，请填写志望理由书内容后提交</p>
              </div>


              {/* 文书内容填写 */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-gray-500">志望理由书内容 <span className="text-red-500">*</span></label>
                  <span className="text-[10px] text-gray-400">已输入 {essayContent.length} 字</span>
                </div>
                <textarea
                  className={inputCls}
                  style={{ ...inputBase, height: "220px", resize: "none" }}
                  value={essayContent}
                  onChange={e => setEssayContent(e.target.value)}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  placeholder="请直接在此处粘贴或输入您的志望理由书内容..."
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5">备注信息 (选填)</label>
                <input className={inputCls} style={inputBase} value={notes} onChange={e => setNotes(e.target.value)} onFocus={onFocus} onBlur={onBlur} placeholder="如有特殊要求请说明" />
              </div>
            </>
          )}
        </div>

        {/* 底部按钮 */}
        <div className="px-6 py-4 flex-shrink-0 flex gap-3" style={{ borderTop: "1px solid var(--gray-100)" }}>
          {urgentStep === 1 ? (
            <>
              <button onClick={onClose} className="flex-1 py-2.5 text-sm font-semibold rounded-xl" style={{ background: "var(--gray-100)", color: "var(--gray-600)" }}>取消</button>
              <button
                onClick={() => { if (screenshotUrl && readConfirmed) setUrgentStep(2); }}
                disabled={!screenshotUrl || !readConfirmed}
                className="flex-[2] py-2.5 text-sm font-semibold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
                style={{ background: screenshotUrl && readConfirmed ? "#D97706" : "var(--gray-200)", color: "#fff" }}
              >
                下一步：填写志望理由书 <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setUrgentStep(1)} className="flex-1 py-2.5 text-sm font-semibold rounded-xl flex items-center justify-center gap-1.5" style={{ background: "var(--gray-100)", color: "var(--gray-600)" }}>
                <ArrowLeft className="w-4 h-4" /> 返回
              </button>
              <button
                onClick={() => { if (screenshotUrl && essayContent.trim().length >= 10) onSubmit(screenshotUrl, essayContent, notes); }}
                disabled={!screenshotUrl || essayContent.trim().length < 10}
                className="flex-[2] py-2.5 text-sm font-semibold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
                style={{ background: screenshotUrl && essayContent.trim().length >= 10 ? "#D97706" : "var(--gray-200)", color: "#fff" }}
              >
                <Send className="w-4 h-4" /> 提交加急修改申请
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ── 服务规则弹窗（普通修改用）──
function RulesModal({ 
  onAgree, 
  onClose,
  serviceType 
}: { 
  onAgree: () => void; 
  onClose: () => void;
  serviceType: 'normal' | 'urgent';
}) {
  const [agreed, setAgreed] = useState(false);
  const isUrgent = serviceType === 'urgent';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden flex flex-col"
        style={{ background: "var(--white)", maxHeight: "85vh", boxShadow: "0 24px 64px rgba(0,0,0,0.18)" }}
      >
        <div className="px-6 pt-6 pb-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--gray-100)" }}>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--red-soft)" }}>
              <ShieldCheck className="w-4 h-4" style={{ color: "var(--red)" }} />
            </div>
            <h2 className="text-base font-bold" style={{ color: "var(--gray-900)" }}>
              服务规则与受理条件 ({isUrgent ? '加急' : '普通'})
            </h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <div className="p-4 rounded-xl" style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}>
            <p className="text-sm font-bold mb-2" style={{ color: "var(--gray-800)" }}>核心规则</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><span>•</span> <span>交付时间：{isUrgent ? '缴费审核通过后的3个工作日内' : '7个工作日内'}完成修改。</span></li>
              <li className="flex gap-2"><span>•</span> <span>修改内容：语法修正 + 结构建议（不直接代写内容）。</span></li>
              <li className="flex gap-2"><span>•</span> <span>提交方式：直接在文本框粘贴内容，不接受文件上传。</span></li>
              {isUrgent && <li className="flex gap-2 text-red-600 font-semibold"><span>•</span> <span>加急说明：支付成功后不可退款。</span></li>}
            </ul>
          </div>

          <div className="p-4 rounded-xl" style={{ background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.1)" }}>
            <p className="text-xs font-bold text-red-600 mb-1">受理条件</p>
            <p className="text-xs text-red-500">
              需已付清全款学费。普通修改距出愿截止日 7 天内不可提交；加急修改距出愿截止日 3 天内不可提交，并需先完成缴费审核。
            </p>
          </div>
        </div>

        <div className="px-6 py-4 flex-shrink-0 space-y-3" style={{ borderTop: "1px solid var(--gray-100)" }}>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 w-4 h-4 rounded" />
            <span className="text-xs text-gray-600">我已仔细阅读并同意以上服务规则。</span>
          </label>
          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-2.5 text-sm font-semibold rounded-xl" style={{ background: "var(--gray-100)", color: "var(--gray-600)" }}>返回</button>
            <button
              onClick={() => { if (agreed) onAgree(); }}
              disabled={!agreed}
              className="flex-1 py-2.5 text-sm font-semibold rounded-xl disabled:opacity-50"
              style={{ background: agreed ? "var(--blue)" : "var(--gray-200)", color: agreed ? "#fff" : "var(--gray-400)" }}
            >
              同意并提交
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


// ── 提交成功弹窗 ──
function SuccessModal({ result, serviceType, onClose }: { result: { usedAfter: number; remaining: number }; serviceType: 'normal' | 'urgent'; onClose: () => void; }) {
  const deliveryDays = serviceType === 'urgent' ? '3' : '7';
  const isUrgent = serviceType === 'urgent';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.45)" }}>
      <div className="w-full max-w-md rounded-2xl p-6 text-center space-y-4" style={{ background: "var(--white)", boxShadow: "0 24px 64px rgba(0,0,0,0.18)" }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto" style={{ background: isUrgent ? "#FFFBEB" : "rgba(0,82,204,0.08)" }}>
          <PartyPopper className="w-7 h-7" style={{ color: isUrgent ? "#D97706" : "var(--blue)" }} />
        </div>
        <div>
          <h2 className="text-lg font-bold mb-2">提交成功！</h2>
          <p className="text-sm text-gray-500">
            {isUrgent
              ? <>当前状态：<strong style={{ color: "#D97706" }}>缴费审核中</strong>。审核通过后文书团队开始修改，预计 <strong>{deliveryDays} 个工作日</strong>内完成。进度会在<strong style={{ color: "#000", fontWeight: 900 }}>学员个人页面</strong>和群内<strong style={{ color: "#000", fontWeight: 900 }}>学务机器人</strong>同步通知。</>
              : <>当前状态：<strong style={{ color: "var(--blue)" }}>待审核</strong>。文书团队审核后进入修改中，终态为<strong style={{ color: "var(--blue)", fontWeight: 900 }}>修改完毕</strong>，预计 <strong>{deliveryDays} 个工作日</strong>内完成。进度会在<strong style={{ color: "#000", fontWeight: 900 }}>学员个人页面</strong>和群内<strong style={{ color: "#000", fontWeight: 900 }}>学务机器人</strong>同步通知。</>
            }
          </p>
        </div>
        <button onClick={onClose} className="w-full py-2.5 text-sm font-semibold rounded-xl" style={{ background: isUrgent ? "#D97706" : "var(--blue)", color: "#fff" }}>我知道了</button>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border px-4 py-3" style={{ background: "var(--gray-50)", borderColor: "var(--gray-100)" }}>
      <p className="text-[11px] font-bold text-gray-400 mb-1">{label}</p>
      <p className="text-sm font-semibold text-gray-900 break-words">{value}</p>
    </div>
  );
}

export default function WritingService() {
  const { admissionEvents } = useAdmissionScheduleData();
  const { user, loading: authLoading } = useAuth({ redirectOnUnauthenticated: true });
  const urlUniversity = getUrlParam("university");
  const urlFaculty = getUrlParam("faculty");
  const urlDeadline = getUrlParam("deadline");
  const [step, setStep] = useState(1); // 1: 基本信息与服务选择, 2: 内容填写（仅普通修改用）
  const [formData, setFormData] = useState<FormData>({ name: "", wechat: "", university: "", faculty: "", essayContent: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<{ usedAfter: number; remaining: number } | null>(null);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [serviceType, setServiceType] = useState<'normal' | 'urgent'>('normal');

  const [paymentScreenshotUrl, setPaymentScreenshotUrl] = useState<string | null>(null);
  const [showUrgentUnlockModal, setShowUrgentUnlockModal] = useState(false);

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      name: user?.chineseName?.trim() || prev.name,
      wechat: user?.openId?.trim() || prev.wechat,
      university: urlUniversity || prev.university,
      faculty: urlFaculty || prev.faculty,
    }));
  }, [user?.chineseName, user?.openId, urlUniversity, urlFaculty]);

  const submitMutation = trpc.writing.submit.useMutation();
  const debouncedWechat = useDebounce(formData.wechat, 600);
  const debouncedUniversity = useDebounce(formData.university, 600);
  const debouncedFaculty = useDebounce(formData.faculty, 600);
  const canQuery = debouncedWechat.trim().length > 0 && debouncedUniversity.trim().length > 0 && debouncedFaculty.trim().length > 0;
  const countQuery = trpc.writing.getCount.useQuery({ wechat: debouncedWechat, university: debouncedUniversity, faculty: debouncedFaculty }, { enabled: canQuery, staleTime: 10_000 });
  const normalWritingUsed = countQuery.data?.used ?? 0;
  const normalWritingRemaining = countQuery.data?.remaining ?? Math.max(0, FREE_WRITING_LIMIT - normalWritingUsed);
  const normalFreeIsFull = canQuery && (countQuery.data?.isFull ?? false);
  const activeNormalCount = countQuery.data?.activeNormalCount ?? 0;
  const activeNormalLimit = countQuery.data?.activeNormalLimit ?? ACTIVE_NORMAL_WRITING_LIMIT;
  const activeNormalRemaining = countQuery.data?.activeNormalRemaining ?? Math.max(0, activeNormalLimit - activeNormalCount);
  const activeNormalIsFull = canQuery && (countQuery.data?.activeNormalIsFull ?? false);
  const normalSubmitBlocked = serviceType === 'normal' && (normalFreeIsFull || activeNormalIsFull);

  const autoDeadline = urlDeadline || getApplicationDeadline(admissionEvents, formData.university);
  const { normalExpired, urgentExpired, daysLeft, deadlineDateStr } = checkDeadline(autoDeadline);
  const normalDeadlineBlocked = serviceType === 'normal' && normalExpired;
  const canSubmit = !normalSubmitBlocked && !normalDeadlineBlocked;

  const doSubmit = async (overrideData?: { essayContent: string; notes: string; screenshotUrl: string; type: 'urgent' }) => {
    setSubmitting(true); setSubmitError(null);
    try {
      const isUrgentOverride = overrideData?.type === 'urgent';
      const requestedServiceType = isUrgentOverride ? 'urgent' : serviceType;
      const latestDeadline = urlDeadline || getApplicationDeadline(admissionEvents, formData.university);
      const latestDeadlineStatus = checkDeadline(latestDeadline);
      if (requestedServiceType === 'normal' && latestDeadlineStatus.normalExpired) {
        setSubmitError(`距离出愿截止日不足 ${DEADLINE_DAYS_NORMAL} 天或已截止，无法提交普通修改。`);
        return;
      }
      if (requestedServiceType === 'urgent' && latestDeadlineStatus.urgentExpired) {
        setSubmitError(`距离出愿截止日不足 ${DEADLINE_DAYS_URGENT} 天或已截止，无法提交加急修改。`);
        return;
      }
      const result = await submitMutation.mutateAsync({
        ...formData,
        essayContent: overrideData?.essayContent ?? formData.essayContent,
        notes: overrideData?.notes ?? formData.notes,
        deadline: latestDeadline || "无需填写截止日期",
        serviceType: requestedServiceType,
        paymentScreenshotUrl: overrideData?.screenshotUrl ?? paymentScreenshotUrl ?? undefined,
      });
      setSubmitResult({ usedAfter: result.usedAfter, remaining: result.remaining });
      if (isUrgentOverride) setServiceType('urgent');
      setSubmitted(true); setShowSuccessModal(true);
    } catch (err: any) { setSubmitError(err?.data?.message || err?.message || "提交失败"); } finally { setSubmitting(false); }
  };



  return (
    <div className="min-h-screen bg-gray-50">
      {/* 加急修改解锁弹窗（缴费截图+文书填写合并流程） */}
      {showUrgentUnlockModal && (
        <UrgentUnlockModal
          formData={formData}
          onSubmit={(screenshotUrl, essayContent, notes) => {
            setShowUrgentUnlockModal(false);
            doSubmit({ essayContent, notes, screenshotUrl, type: 'urgent' });
          }}
          onClose={() => setShowUrgentUnlockModal(false)}
        />
      )}
      {showRulesModal && (
        <RulesModal serviceType={serviceType} onAgree={() => { setAgreedToRules(true); setShowRulesModal(false); setTimeout(doSubmit, 50); }} onClose={() => setShowRulesModal(false)} />
      )}
      {showSuccessModal && submitResult && <SuccessModal result={submitResult} serviceType={serviceType} onClose={() => {
        setShowSuccessModal(false);
        setSubmitted(false);
        setSubmitResult(null);
        setAgreedToRules(false);
        setStep(1);
        setFormData(prev => ({ ...prev, essayContent: "", notes: "" }));
        setPaymentScreenshotUrl(null);
        setServiceType('normal');
      }} />}

      <div className="bg-white border-b border-gray-200">
        <div className="h-0.5 bg-gradient-to-r from-red-500 via-blue-600 to-transparent" />
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center"><FileText className="w-5 h-5 text-red-600" /></div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">志望理由书修改服务</h1>
              <p className="text-xs text-gray-500">专业修改语法表达、内容点评 · 辅导团队均为日籍博士老师</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* 步骤指示器（仅普通修改显示） */}
        {serviceType === 'normal' && (
          <div className="flex items-center gap-3 mb-8">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${step === 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">1</span> 绑定信息与服务
            </div>
            <div className="h-px w-8 bg-gray-200" />
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${step === 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">2</span> 填写内容与提交
            </div>
          </div>
        )}

        {step === 1 ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border p-4" style={{ background: "var(--blue-soft)", borderColor: "rgba(0,82,204,0.16)" }}>
                <ShieldCheck className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: "var(--blue)" }} />
                <div>
                  <h2 className="text-sm font-bold text-gray-900">已自动绑定学员与报考院校</h2>
                  <p className="text-xs mt-1 text-gray-500">姓名、微信号、文理科、志望大学和学部来自登录学员资料与报考计划，不需要重复填写。系统会自动读取院校出愿截止日：普通修改距截止日 7 天内不可提交，加急修改距截止日 3 天内不可提交。</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <InfoItem label="姓名" value={authLoading ? "读取中..." : formData.name || "未确认"} />
                <InfoItem label="绑定微信" value={authLoading ? "读取中..." : (formData.wechat?.startsWith("demo:") ? "演示账号" : formData.wechat || "未绑定")} />
                <InfoItem label="文理科" value={getSubjectLabel(user?.subject)} />
                <InfoItem label="志望大学" value={formData.university || "请从院校服务入口进入"} />
                <InfoItem label="报考学部/研究科" value={formData.faculty || "请从院校服务入口进入"} />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold text-gray-500">选择服务类型</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 普通修改卡片 */}
                <div onClick={() => setServiceType('normal')} className={`relative rounded-2xl p-5 border-2 transition-all cursor-pointer ${serviceType === 'normal' ? 'border-blue-600 bg-blue-50/30 shadow-md' : 'border-gray-200 bg-white opacity-70'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2"><Clock className="w-5 h-5 text-blue-600" /><span className="text-xs font-bold text-blue-600">STANDARD</span></div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${serviceType === 'normal' ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}>{serviceType === 'normal' && <div className="w-2 h-2 rounded-full bg-white" />}</div>
                  </div>
                  <h3 className="font-bold text-gray-900">普通修改</h3>
                  <p className="text-xs text-gray-400 mt-1">7个工作日交付 · 免费 · 截止日前7天内不可提交</p>
                  <p className="text-xs text-blue-600 font-semibold mt-2">每位学员 × 每所大学 × 每个学部保留 {FREE_WRITING_LIMIT} 次免费普通修改；当前该学部已使用 {normalWritingUsed}/{FREE_WRITING_LIMIT} 次，剩余 {normalWritingRemaining} 次。</p>
                  {autoDeadline && <p className={`text-xs font-semibold mt-2 ${normalExpired ? "text-red-600" : "text-gray-500"}`}>出愿截止：{deadlineDateStr}{daysLeft !== null && daysLeft >= 0 ? `（还剩 ${daysLeft} 天）` : "（已截止）"}</p>}
                </div>

                {/* 加急修改卡片 — 锁头解锁入口 */}
                <div
                  className="relative rounded-2xl p-5 border-2 transition-all overflow-hidden"
                  style={{ borderColor: "#F59E0B", background: "#FFFBEB", cursor: "default" }}
                >
                  {/* 顶部标签行 */}
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-5 h-5" style={{ color: "#D97706" }} />
                    <span className="text-sm font-extrabold tracking-wider" style={{ color: "#D97706" }}>URGENT</span>
                  </div>

                  {/* 标题和描述 */}
                  <h3 className="text-lg font-extrabold mb-1" style={{ color: "#78350F", letterSpacing: "-0.01em" }}>加急修改</h3>
                  <p className="text-sm font-semibold" style={{ color: "#92400E" }}>缴费审核通过后的3个工作日 · <span className="text-base font-extrabold">¥5,000</span> / 篇 · 截止日前3天内不可提交</p>
                  {autoDeadline && <p className={`text-xs font-semibold mt-2 ${urgentExpired ? "text-red-600" : "text-amber-700"}`}>出愿截止：{deadlineDateStr}{daysLeft !== null && daysLeft >= 0 ? `（还剩 ${daysLeft} 天）` : "（已截止）"}</p>}

                  {/* 解锁按钮 */}
                  <button
                    onClick={() => {
                      if (urgentExpired) { setSubmitError(`距离出愿截止日不足 ${DEADLINE_DAYS_URGENT} 天或已截止，无法提交加急修改。`); return; }
                      setShowUrgentUnlockModal(true);
                    }}
                    disabled={urgentExpired || !formData.name || !formData.wechat || !formData.university || !formData.faculty}
                    className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-extrabold text-base transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      background: urgentExpired ? "var(--gray-300)" : "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
                      color: "#fff",
                      boxShadow: urgentExpired ? "none" : "0 4px 14px rgba(217,119,6,0.35)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    <Lock className="w-5 h-5" />
                    {urgentExpired ? "已超出加急受理期限" : "点击解锁加急修改"}
                  </button>

                </div>
              </div>
            </div>

            {/* 普通修改下一步按钮 */}
            {serviceType === 'normal' && (
              <>
                <button
                  onClick={() => {
                    if (normalFreeIsFull) { setSubmitError(`该学部（${formData.university} · ${formData.faculty}）的普通免费修改次数（${FREE_WRITING_LIMIT}次）已用完，如需继续请联系客服或选择加急修改。`); return; }
                    if (activeNormalIsFull) { setSubmitError(`当前已有 ${activeNormalLimit} 个普通修改正在处理中，请等待其中一个状态变为"修改完毕"后再提交新的普通修改；加急修改不限次数。`); return; }
                    if (normalDeadlineBlocked) { setSubmitError(`距离出愿截止日不足 ${DEADLINE_DAYS_NORMAL} 天或已截止，无法提交普通修改。`); return; }
                    if (formData.name && formData.wechat && formData.university && formData.faculty && canSubmit) setStep(2);
                  }}
                  disabled={authLoading || !formData.name || !formData.wechat || !formData.university || !formData.faculty || !canSubmit}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:bg-blue-700 shadow-lg"
                >
                  下一步：填写文书内容 <ArrowRight className="w-5 h-5" />
                </button>
                {normalFreeIsFull && <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-xs"><AlertTriangle className="w-4 h-4" />该学部（{formData.university} · {formData.faculty}）的普通免费修改次数（{FREE_WRITING_LIMIT}次）已用完，如需继续请联系客服或选择加急修改。</div>}
                {activeNormalIsFull && <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-xs"><AlertTriangle className="w-4 h-4" />当前已有 {activeNormalLimit} 个普通修改正在处理中，请等待其中一个状态变为"修改完毕"后再提交新的普通修改；加急修改不限次数。</div>}
                {normalDeadlineBlocked && <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-xs"><AlertTriangle className="w-4 h-4" />距离出愿截止日不足 {DEADLINE_DAYS_NORMAL} 天或已截止，无法提交普通修改。</div>}
                {urgentExpired && <div className="p-3 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2 text-red-600 text-xs"><AlertTriangle className="w-4 h-4" />距离出愿截止日不足 {DEADLINE_DAYS_URGENT} 天或已截止，无法提交加急修改。</div>}
                {submitError && <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl flex items-center gap-2 text-amber-700 text-xs"><AlertTriangle className="w-4 h-4" />{submitError}</div>}
              </>
            )}
          </div>
        ) : (
          /* Step 2：普通修改文书填写 */
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-gray-500">志望理由书内容 <span className="text-red-500">*</span></label>
                <span className="text-[10px] text-gray-400">当前已输入 {formData.essayContent.length} 字</span>
              </div>
              <textarea
                className={inputCls}
                style={{ ...inputBase, height: "300px", resize: "none" }}
                value={formData.essayContent}
                onChange={e => setFormData({ ...formData, essayContent: e.target.value })}
                onFocus={onFocus}
                onBlur={onBlur}
                placeholder="请直接在此处粘贴或输入您的志望理由书内容..."
              />
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5">备注信息 (选填)</label>
                <input className={inputCls} style={inputBase} value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} onFocus={onFocus} onBlur={onBlur} placeholder="如有特殊要求请说明" />
              </div>
            </div>

            {submitError && <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm"><AlertTriangle className="w-5 h-5" />{submitError}</div>}

            <div className="flex gap-4">
              <button onClick={() => setStep(1)} className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all"><ArrowLeft className="w-5 h-5" /> 返回修改信息</button>
              <button
                onClick={() => setShowRulesModal(true)}
                disabled={submitting || formData.essayContent.length < 10 || normalDeadlineBlocked}
                className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-blue-700 transition-all shadow-lg"
              >
                {submitting ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Send className="w-5 h-5" /> 确认规则并提交申请</>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
