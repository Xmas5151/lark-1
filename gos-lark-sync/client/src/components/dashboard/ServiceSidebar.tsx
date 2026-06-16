/**
 * ServiceSidebar — 院校服务侧边栏
 *
 * 固定在院校服务 Tab 右侧，按任务类型展示：
 *  - 志望理由书普通修改
 *  - 志望理由书加急修改
 *  - 面试稿梳理
 *  - 面试模拟
 *
 * 每个任务板块下按院校/学部列出对应服务的使用次数、剩余次数与任务流程进度。
 */

import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { ChevronDown, ChevronUp, FileText, Mic, Lock } from "lucide-react";

// ─── 流程定义 ──────────────────────────────────────────────────────────────────

/** 志望理由书普通修改流程 */
const WRITING_NORMAL_STEPS = ["提交成功", "待审核", "修改中", "修改完毕"];

/** 志望理由书加急修改流程 */
const WRITING_URGENT_STEPS = ["提交成功", "待审批", "审批通过", "修改中", "修改完毕"];

/** 面试辅导流程（线上） */
const INTERVIEW_ONLINE_STEPS = ["提交成功", "受付中", "已发放链接"];

/** 面试辅导流程（线下） */
const INTERVIEW_OFFLINE_STEPS = ["提交成功", "受付中", "5G教室"];

type ServiceType = "writing-normal" | "writing-urgent" | "interview-script" | "interview-mock";

type PlanSummary = {
  id: number;
  university: string;
  faculty: string;
  dept?: string | null;
  hasMotivationLetter: number;
  hasInterview: number;
};

const SERVICE_CONFIG: Record<ServiceType, {
  title: string;
  description: string;
  icon: "file" | "mic";
  color: string;
}> = {
  "writing-normal": {
    title: "志望理由书普通修改",
    description: "每学部 2 次免费普通修改",
    icon: "file",
    color: "var(--blue)",
  },
  "writing-urgent": {
    title: "志望理由书加急修改",
    description: "不限次数，需先缴费审核",
    icon: "file",
    color: "#D97706",
  },
  "interview-script": {
    title: "面试稿梳理",
    description: "与面试模拟共享每学部 2 次免费面试辅导次数",
    icon: "mic",
    color: "var(--red)",
  },
  "interview-mock": {
    title: "面试模拟",
    description: "与面试稿梳理共享每学部 2 次免费面试辅导次数",
    icon: "mic",
    color: "var(--red)",
  },
};

// ─── 状态 → 节点索引映射 ────────────────────────────────────────────────────────

/**
 * 根据 status / deliveryStatus / paymentStatus 计算当前已点亮到第几步（0-based）。
 * 返回值表示「已激活的最后一个节点索引」，-1 表示未提交。
 */
function getWritingNormalActiveStep(deliveryStatus?: string | null, status?: string | null): number {
  // 优先使用新的 deliveryStatus：in_progress → 修改中，delivered → 修改完毕；
  // 兼容旧的 status：pending → 待审核，reviewing → 修改中，done → 修改完毕。
  if (deliveryStatus === "delivered" || status === "done") return 3;
  if (deliveryStatus === "in_progress" || deliveryStatus === "approved" || status === "reviewing") return 2;
  if (deliveryStatus === "pending_review" || status === "pending") return 1;
  return 0;
}

function getWritingUrgentActiveStep(deliveryStatus?: string | null, paymentStatus?: string | null, status?: string | null): number {
  // 加急流程同样以 deliveryStatus 为主，paymentStatus 仅用于兼容付款审批阶段。
  if (deliveryStatus === "delivered" || status === "done") return 4;
  if (deliveryStatus === "in_progress" || status === "reviewing") return 3;
  if (deliveryStatus === "approved" || paymentStatus === "approved") return 2;
  if (deliveryStatus === "pending_review" || paymentStatus === "pending_review") return 1;
  return 0;
}

function getInterviewActiveStep(status: string): number {
  // status: pending → 受付中(1), reviewing/done → 已发放链接/5G教室(2)
  if (status === "done" || status === "reviewing") return 2;
  if (status === "pending") return 1;
  return 0;
}

// ─── 子组件：流程步骤条 ────────────────────────────────────────────────────────

function StepBar({ steps, activeIndex }: { steps: string[]; activeIndex: number }) {
  return (
    <div className="flex items-center gap-0 mt-1.5 flex-wrap">
      {steps.map((step, i) => {
        const lit = i <= activeIndex;
        return (
          <span key={step} className="flex items-center gap-0">
            <span
              className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
              style={{
                background: lit ? "var(--blue)" : "white",
                color: lit ? "white" : "var(--blue)",
                border: `1px solid ${lit ? "var(--blue)" : "rgba(0,82,204,0.22)"}`,
                transition: "all 0.2s",
              }}
            >
              {step}
            </span>
            {i < steps.length - 1 && (
              <span
                className="text-[10px] mx-0.5"
                style={{ color: lit && i < activeIndex ? "var(--blue)" : "var(--gray-300)" }}
              >
                —
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

// ─── 子组件：任务行 ────────────────────────────────────────────────────────────

function TaskRow({
  label,
  steps,
  activeIndex,
  isUrgent = false,
  isRejected = false,
}: {
  label: string;
  steps: string[];
  activeIndex: number;
  isUrgent?: boolean;
  isRejected?: boolean;
}) {
  return (
    <div className="py-2 border-b last:border-b-0" style={{ borderColor: "var(--gray-100)" }}>
      <div className="flex items-center gap-1.5 mb-0.5">
        {isUrgent && (
          <span
            className="text-[9px] font-bold px-1 py-0.5 rounded"
            style={{ background: "rgba(232,0,45,0.08)", color: "var(--red)" }}
          >
            加急
          </span>
        )}
        <span className="text-[11px] font-medium" style={{ color: "var(--gray-700)" }}>
          {label}
        </span>
        {isRejected && (
          <span
            className="text-[9px] font-bold px-1 py-0.5 rounded ml-auto"
            style={{ background: "rgba(232,0,45,0.08)", color: "var(--red)" }}
          >
            已驳回
          </span>
        )}
      </div>
      {isRejected ? (
        <div className="text-[10px] mt-1" style={{ color: "var(--gray-400)" }}>
          缴费审核未通过，请重新提交
        </div>
      ) : (
        <StepBar steps={steps} activeIndex={activeIndex} />
      )}
    </div>
  );
}

function formatPlanTitle(plan: PlanSummary): string {
  return `${plan.university} · ${plan.faculty}${plan.dept ? ` · ${plan.dept}` : ""}`;
}

function formatFiniteUsage(used?: number, limit?: number): string {
  if (typeof used !== "number" || typeof limit !== "number") return "加载中…";
  return used > 0 ? `第 ${used}/${limit} 次，剩余 ${Math.max(0, limit - used)} 次` : `未使用，剩余 ${limit} 次`;
}

function formatUnlimitedUsage(used: number): string {
  return used > 0 ? `已提交 ${used} 次，剩余不限` : "未使用，剩余不限";
}

// ─── 子组件：任务板块中的单所院校行 ──────────────────────────────────────────────

function ServicePlanRow({ plan, serviceType }: { plan: PlanSummary; serviceType: ServiceType }) {
  const [open, setOpen] = useState(false);
  const isWriting = serviceType === "writing-normal" || serviceType === "writing-urgent";
  const isInterview = serviceType === "interview-script" || serviceType === "interview-mock";

  const writingCountQuery = trpc.writing.getCount.useQuery(
    { university: plan.university, faculty: plan.faculty },
    { enabled: isWriting }
  );
  const writingProgressQuery = trpc.student.writingProgress.useQuery(
    { university: plan.university, faculty: plan.faculty },
    { enabled: isWriting }
  );
  const interviewCountQuery = trpc.interview.getCount.useQuery(
    { university: plan.university, faculty: plan.faculty },
    { enabled: isInterview }
  );
  const interviewProgressQuery = trpc.student.interviewProgress.useQuery(
    { university: plan.university, faculty: plan.faculty },
    { enabled: isInterview }
  );

  const normalWritings = writingProgressQuery.data?.filter(w => w.serviceType === "normal") ?? [];
  const urgentWritings = writingProgressQuery.data?.filter(w => w.serviceType === "urgent") ?? [];
  const scriptBookings = interviewProgressQuery.data?.filter(iv => iv.serviceType === "script") ?? [];
  const mockBookings = interviewProgressQuery.data?.filter(iv => iv.serviceType === "mock") ?? [];

  const writingData = writingCountQuery.data;
  const interviewData = interviewCountQuery.data;

  const tasks = serviceType === "writing-normal"
    ? normalWritings
    : serviceType === "writing-urgent"
      ? urgentWritings
      : serviceType === "interview-script"
        ? scriptBookings
        : mockBookings;

  const usageText = serviceType === "writing-urgent"
    ? formatUnlimitedUsage(urgentWritings.length)
    : serviceType === "writing-normal"
      ? formatFiniteUsage(writingData?.used, writingData?.limit)
      : formatFiniteUsage(interviewData?.used, interviewData?.limit);

  const loading = isWriting
    ? writingCountQuery.isLoading || writingProgressQuery.isLoading
    : interviewCountQuery.isLoading || interviewProgressQuery.isLoading;

  // 只展示学员已经提交过该服务类型的学校/学部；仅选择为志望但未提交的记录不进入进度栏。
  if (!loading && tasks.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--gray-200)", background: "white" }}>
      <button
        className="w-full flex items-center gap-2 px-3 py-2.5 text-left transition hover:bg-gray-50"
        onClick={() => setOpen(v => !v)}
      >
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold truncate" style={{ color: "var(--gray-900)" }}>
            {formatPlanTitle(plan)}
          </div>
          <div className="text-[10px] truncate" style={{ color: "var(--gray-500)" }}>
            {usageText}
          </div>
        </div>
        {open
          ? <ChevronUp className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--gray-400)" }} />
          : <ChevronDown className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--gray-400)" }} />
        }
      </button>

      {open && (
        <div className="px-3 pb-3 border-t" style={{ borderColor: "var(--gray-100)" }}>
          {loading ? (
            <p className="text-[11px] text-center py-3" style={{ color: "var(--gray-400)" }}>加载中…</p>
          ) : tasks.length > 0 ? (
            <div>
              {serviceType === "writing-normal" && normalWritings.map((w, i) => (
                <TaskRow
                  key={w.id}
                  label={`${plan.university} 第 ${i + 1} 次普通修改`}
                  steps={WRITING_NORMAL_STEPS}
                  activeIndex={getWritingNormalActiveStep(w.deliveryStatus, w.status)}
                />
              ))}
              {serviceType === "writing-urgent" && urgentWritings.map((w, i) => (
                <TaskRow
                  key={w.id}
                  label={`${plan.university} 第 ${i + 1} 次加急修改`}
                  steps={WRITING_URGENT_STEPS}
                  activeIndex={getWritingUrgentActiveStep(w.deliveryStatus, w.paymentStatus ?? "unpaid", w.status)}
                  isUrgent
                  isRejected={w.paymentStatus === "rejected"}
                />
              ))}
              {serviceType === "interview-script" && scriptBookings.map((iv, i) => (
                <TaskRow
                  key={iv.id}
                  label={`${plan.university} 第 ${i + 1} 次面试稿梳理`}
                  steps={iv.interviewMode === "online" ? INTERVIEW_ONLINE_STEPS : INTERVIEW_OFFLINE_STEPS}
                  activeIndex={getInterviewActiveStep(iv.status)}
                />
              ))}
              {serviceType === "interview-mock" && mockBookings.map((iv, i) => (
                <TaskRow
                  key={iv.id}
                  label={`${plan.university} 第 ${i + 1} 次面试模拟`}
                  steps={iv.interviewMode === "online" ? INTERVIEW_ONLINE_STEPS : INTERVIEW_OFFLINE_STEPS}
                  activeIndex={getInterviewActiveStep(iv.status)}
                />
              ))}
            </div>
          ) : (
            <p className="text-[11px] text-center py-3" style={{ color: "var(--gray-400)" }}>
              暂无提交记录
            </p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── 子组件：任务板块 ────────────────────────────────────────────────────────────

function ServiceTaskGroup({
  serviceType,
  plans,
  defaultOpen = false,
}: {
  serviceType: ServiceType;
  plans: PlanSummary[];
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const config = SERVICE_CONFIG[serviceType];
  const Icon = config.icon === "file" ? FileText : Mic;

  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--gray-200)", background: "white" }}>
      <button
        className="w-full flex items-center gap-2 px-3 py-2.5 text-left transition hover:bg-gray-50"
        onClick={() => setOpen(v => !v)}
      >
        <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: config.color }} />
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold truncate" style={{ color: "var(--gray-900)" }}>
            {config.title}
          </div>
          <div className="text-[10px] truncate" style={{ color: "var(--gray-500)" }}>
            {config.description} · 仅显示已提交任务
          </div>
        </div>
        {open
          ? <ChevronUp className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--gray-400)" }} />
          : <ChevronDown className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--gray-400)" }} />
        }
      </button>

      {open && (
        <div className="p-2 border-t space-y-2" style={{ borderColor: "var(--gray-100)", background: "var(--gray-50)" }}>
          {plans.length === 0 ? (
            <p className="text-[11px] text-center py-3" style={{ color: "var(--gray-400)" }}>
              暂无适用院校
            </p>
          ) : (
            plans.map(plan => (
              <ServicePlanRow key={`${serviceType}-${plan.id}`} plan={plan} serviceType={serviceType} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

// ─── 主组件：ServiceSidebar ────────────────────────────────────────────────────

interface ServiceSidebarProps {
  plans: PlanSummary[];
}

export default function ServiceSidebar({ plans }: ServiceSidebarProps) {
  const writingPlans = plans.filter(plan => plan.hasMotivationLetter === 1);
  const interviewPlans = plans.filter(plan => plan.hasInterview === 1);

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        background: "var(--gray-50)",
        borderColor: "var(--gray-200)",
      }}
    >
      {/* 标题栏 */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{
          borderColor: "var(--gray-200)",
          background: "white",
        }}
      >
        <Lock className="w-3.5 h-3.5" style={{ color: "var(--gray-400)" }} />
        <span className="text-xs font-bold tracking-wide" style={{ color: "var(--gray-700)" }}>
          服务进度
        </span>
      </div>

      {/* 任务类型列表 */}
      <div className="p-3 space-y-2">
        {plans.length === 0 ? (
          <p className="text-[11px] text-center py-4" style={{ color: "var(--gray-400)" }}>
            暂无院校
          </p>
        ) : (
          <>
            <ServiceTaskGroup serviceType="writing-normal" plans={writingPlans} defaultOpen />
            <ServiceTaskGroup serviceType="writing-urgent" plans={writingPlans} />
            <ServiceTaskGroup serviceType="interview-script" plans={interviewPlans} />
            <ServiceTaskGroup serviceType="interview-mock" plans={interviewPlans} />
          </>
        )}
      </div>

      {/* ── 服务规则（固定底部，只显示一次） ── */}
      <div
        className="mx-3 mb-3 rounded-xl border px-3 py-2.5 space-y-2"
        style={{ borderColor: "var(--gray-200)", background: "var(--gray-50)" }}
      >
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-[10px]" style={{ color: "var(--gray-400)" }}>ⓘ</span>
          <span className="text-[11px] font-bold" style={{ color: "var(--gray-700)" }}>服务规则</span>
        </div>
        <div className="flex items-start gap-1.5">
          <FileText className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: "var(--blue)" }} />
          <span className="text-[10px] leading-relaxed" style={{ color: "var(--gray-600)" }}>
            志望理由书：每学部 <strong>2 次</strong>免费普通修改；同时进行中最多 <strong>3 个</strong>普通修改
          </span>
        </div>
        <div className="flex items-start gap-1.5">
          <span className="text-[11px] flex-shrink-0" style={{ color: "#D97706" }}>⚡</span>
          <span className="text-[10px] leading-relaxed" style={{ color: "var(--gray-600)" }}>
            加急修改：¥5,000 / 篇，不限次数，需先缴费审核
          </span>
        </div>
        <div className="flex items-start gap-1.5">
          <Mic className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: "var(--red)" }} />
          <span className="text-[10px] leading-relaxed" style={{ color: "var(--gray-600)" }}>
            面试辅导：每学部 <strong>2 次</strong>免费（面试稿梳理 + 模拟面试共享）；同时进行中最多 <strong>3 个</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
