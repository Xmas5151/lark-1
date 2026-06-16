import { useState, type ChangeEvent, type ReactNode } from "react";
import { trpc } from "@/lib/trpc";
import {
  FileText, Mic, School, ChevronDown, ChevronUp,
  Clock, Info, ArrowRight, PenLine, MessagesSquare,
} from "lucide-react";
import type { AdmissionEvent, FacultySchedule } from "@/data/admissionSchedule";
import { useAdmissionScheduleData } from "@/hooks/useLarkData";
import ServiceSidebar from "./ServiceSidebar";

/** 计算距截止日期剩余工作日 */
function calcWorkdaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr); target.setHours(0, 0, 0, 0);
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

function calcDaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr); target.setHours(0, 0, 0, 0);
  return Math.floor((target.getTime() - today.getTime()) / 86400000);
}

function normalizeScheduleText(value: string): string {
  return value
    .replace(/[（(].*?[）)]/g, "")
    .replace(/[・·\s]/g, "")
    .trim();
}

function findAdmissionEvent(admissionEvents: AdmissionEvent[], university: string) {
  const normalized = normalizeScheduleText(university);
  return admissionEvents.find((event) => {
    const eventName = normalizeScheduleText(event.university);
    const eventBase = normalizeScheduleText(event.universityBase);
    return eventName === normalized || eventBase === normalized || eventName.startsWith(normalized) || normalized.startsWith(eventBase);
  });
}

function getDeadlineForUniversity(admissionEvents: AdmissionEvent[], university: string): string {
  const ev = findAdmissionEvent(admissionEvents, university);
  return ev?.applicationEndOnline ?? "";
}

function getInterviewDateForFaculty(admissionEvents: AdmissionEvent[], university: string, faculty: string, dept?: string | null): string {
  const ev = findAdmissionEvent(admissionEvents, university);
  if (!ev) return "";

  const facultyKey = normalizeScheduleText(faculty);
  const deptKey = normalizeScheduleText(dept ?? "");
  const combinedKey = normalizeScheduleText(`${faculty}${dept ?? ""}`);

  const fac = ev.faculties.find((item) => {
    const itemFaculty = normalizeScheduleText(item.faculty);
    const itemDept = normalizeScheduleText(item.dept);
    const itemCombined = normalizeScheduleText(`${item.faculty}${item.dept}`);

    if (deptKey && itemFaculty === facultyKey && itemDept === deptKey) return true;
    if (itemCombined === combinedKey) return true;
    if (combinedKey.includes(itemFaculty) && (!itemDept || combinedKey.includes(itemDept))) return true;
    return itemFaculty === facultyKey || facultyKey.includes(itemFaculty) || itemFaculty.includes(facultyKey);
  });
  return fac?.interviewDate ?? "";
}

function makeServiceHref(path: string, university: string, faculty: string, dates?: { deadline?: string; interviewDate?: string }) {
  const params = new URLSearchParams({ university, faculty });
  if (dates?.deadline) params.set("deadline", dates.deadline);
  if (dates?.interviewDate) params.set("interviewDate", dates.interviewDate);
  return `${path}?${params.toString()}`;
}

function formatDate(dateStr: string): string {
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("zh-CN");
}

export default function UniversityServices() {
  const { admissionEvents } = useAdmissionScheduleData();
  const utils = trpc.useUtils();
  const { data: plans = [] } = trpc.applicationPlan.list.useQuery();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const updateManualDatesMutation = trpc.applicationPlan.updateManualDates.useMutation({
    onSuccess: () => {
      utils.applicationPlan.list.invalidate();
    },
  });

  const handleManualDateChange = (
    plan: { id: number; manualDeadlineDate?: string | null; manualInterviewDate?: string | null },
    field: "manualDeadlineDate" | "manualInterviewDate",
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const value = event.target.value || null;
    updateManualDatesMutation.mutate({
      id: plan.id,
      manualDeadlineDate: field === "manualDeadlineDate" ? value : plan.manualDeadlineDate ?? null,
      manualInterviewDate: field === "manualInterviewDate" ? value : plan.manualInterviewDate ?? null,
    });
  };

  if (plans.length === 0) {
    return (
      <div className="rounded-2xl border p-8 text-center" style={{ background: "white", borderColor: "var(--gray-200)" }}>
        <School className="w-12 h-12 mx-auto mb-3" style={{ color: "var(--gray-300)" }} />
        <h3 className="text-base font-semibold" style={{ color: "var(--gray-700)" }}>暂无院校</h3>
        <p className="text-sm mt-2" style={{ color: "var(--gray-400)" }}>
          请先在「报考计划」中添加院校后，再使用志望理由书和面试辅导服务
        </p>
      </div>
    );
  }

  return (
    /* 两栏布局：左侧主内容 + 右侧固定侧边栏 */
    <div className="flex gap-5 items-start">
      {/* ── 左侧：院校服务主内容 ── */}
      <div className="flex-1 min-w-0 space-y-4">
        <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--gray-200)" }}>
          <h2 className="text-lg font-bold mb-1" style={{ color: "var(--gray-900)" }}>院校服务</h2>
          <p className="text-xs mb-4" style={{ color: "var(--gray-500)" }}>
            选择已报考院校后，可进入志望理由书和面试辅导服务。普通文书距出愿截止日 7 天内不可提交，加急文书距截止日 3 天内不可提交；面试辅导距正式面试日 7 天内不可预约。
          </p>
          <div className="space-y-2">
            {plans.map((plan) => {
              const expanded = expandedId === plan.id;
              const matchedDeadline = getDeadlineForUniversity(admissionEvents, plan.university);
              const matchedInterviewDate = getInterviewDateForFaculty(admissionEvents, plan.university, plan.faculty, plan.dept);
              const deadline = plan.manualDeadlineDate || matchedDeadline;
              const interviewDate = plan.manualInterviewDate || matchedInterviewDate;
              const daysLeft = deadline ? calcDaysLeft(deadline) : null;
              const interviewDaysLeft = interviewDate ? calcDaysLeft(interviewDate) : null;

              return (
                <div key={plan.id} className="border rounded-xl overflow-hidden" style={{ borderColor: "var(--gray-100)" }}>
                  <button
                    onClick={() => setExpandedId(expanded ? null : plan.id)}
                    className="w-full flex items-center gap-3 p-4 text-left transition hover:bg-gray-50"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold" style={{ color: "var(--gray-900)" }}>{plan.university}</div>
                      <div className="text-xs" style={{ color: "var(--gray-500)" }}>{plan.faculty}{plan.dept ? ` · ${plan.dept}` : ""}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {plan.hasMotivationLetter === 1 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                          志望理由书
                        </span>
                      )}
                      {plan.hasInterview === 1 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: "var(--red-soft)", color: "var(--red)" }}>
                          面试
                        </span>
                      )}
                      {daysLeft !== null && daysLeft > 0 && (
                        <span className="text-[10px] font-mono" style={{ color: daysLeft < 14 ? "var(--red)" : "var(--gray-400)" }}>
                          {daysLeft}天
                        </span>
                      )}
                      {expanded ? <ChevronUp className="w-4 h-4" style={{ color: "var(--gray-400)" }} /> : <ChevronDown className="w-4 h-4" style={{ color: "var(--gray-400)" }} />}
                    </div>
                  </button>

                  {expanded && (
                    <div className="px-4 pb-4 space-y-4 border-t" style={{ borderColor: "var(--gray-100)" }}>
                      {/* 时间信息 */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-3">
                        <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--gray-50)" }}>
                          <Clock className="w-3.5 h-3.5" style={{ color: "var(--gray-400)" }} />
                          <div className="flex-1 min-w-0 text-xs" style={{ color: "var(--gray-500)" }}>
                            <span>出愿截止日：</span>
                            <input
                              type="date"
                              aria-label="修改出愿截止日"
                              className="ml-1 rounded-md border px-2 py-1 text-xs bg-white"
                              style={{ borderColor: "var(--gray-200)", color: "var(--gray-700)" }}
                              value={deadline}
                              onChange={(event) => handleManualDateChange(plan, "manualDeadlineDate", event)}
                              disabled={updateManualDatesMutation.isPending}
                            />
                            {deadline && (
                              <span className="ml-1" style={{ color: "var(--gray-400)" }}>
                                {plan.manualDeadlineDate ? "手动" : matchedDeadline ? "自动" : "手动"}
                              </span>
                            )}
                            {daysLeft !== null && <span className="ml-1 font-semibold" style={{ color: daysLeft < 7 ? "var(--red)" : "var(--blue)" }}>（剩余{daysLeft}天）</span>}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "var(--gray-50)" }}>
                          <Clock className="w-3.5 h-3.5" style={{ color: "var(--gray-400)" }} />
                          <div className="flex-1 min-w-0 text-xs" style={{ color: "var(--gray-500)" }}>
                            <span>面试日期：</span>
                            <input
                              type="date"
                              aria-label="修改面试日期"
                              className="ml-1 rounded-md border px-2 py-1 text-xs bg-white"
                              style={{ borderColor: "var(--gray-200)", color: "var(--gray-700)" }}
                              value={interviewDate}
                              onChange={(event) => handleManualDateChange(plan, "manualInterviewDate", event)}
                              disabled={updateManualDatesMutation.isPending}
                            />
                            {interviewDate && (
                              <span className="ml-1" style={{ color: "var(--gray-400)" }}>
                                {plan.manualInterviewDate ? "手动" : matchedInterviewDate ? "自动" : "手动"}
                              </span>
                            )}
                            {interviewDaysLeft !== null && (
                              <span className="ml-1 font-semibold" style={{ color: interviewDaysLeft < 30 ? "var(--red)" : "var(--gray-700)" }}>
                                （剩余{interviewDaysLeft}天）
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* 完整服务页入口 */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {plan.hasMotivationLetter === 1 && (
                          <ServiceLaunchCard
                            icon={<FileText className="w-5 h-5" style={{ color: "var(--blue)" }} />}
                            title="志望理由书修改服务"
                            description="支持普通修改与加急修改，提交时间以上方出愿截止日为准。"
                            href={makeServiceHref("/writing-service", plan.university, plan.faculty, { deadline })}
                            accent="blue"
                          />
                        )}

                        {plan.hasInterview === 1 && (
                          <ServiceLaunchCard
                            icon={<Mic className="w-5 h-5" style={{ color: "var(--red)" }} />}
                            title="面试辅导"
                            description="提供面试稿梳理与模拟面试，预约时间以上方正式面试日为准。"
                            href={makeServiceHref("/interview-service", plan.university, plan.faculty, { interviewDate })}
                            accent="red"
                            tags={["面试稿梳理", "模拟面试"]}
                          />
                        )}
                      </div>

                      {/* 无需服务提示 */}
                      {plan.hasMotivationLetter === 0 && plan.hasInterview === 0 && (
                        <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: "var(--gray-50)" }}>
                          <Info className="w-4 h-4" style={{ color: "var(--gray-400)" }} />
                          <span className="text-xs" style={{ color: "var(--gray-500)" }}>该专业无需志望理由书和面试</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── 右侧：固定服务进度侧边栏 ── */}
      <div className="w-64 flex-shrink-0 sticky top-[72px]">
        <ServiceSidebar plans={plans} />
      </div>
    </div>
  );
}

function ServiceLaunchCard({
  icon,
  title,
  description,
  href,
  accent,
  tags = [],
}: {
  icon: ReactNode;
  title: string;
  description: string;
  href: string;
  accent: "blue" | "red";
  tags?: string[];
}) {
  const color = accent === "blue" ? "var(--blue)" : "var(--red)";
  const soft = accent === "blue" ? "var(--blue-soft)" : "var(--red-soft)";
  const SupportingIcon = accent === "blue" ? PenLine : MessagesSquare;

  return (
    <a
      href={href}
      className="group block rounded-xl border p-4 transition hover:-translate-y-0.5 hover:shadow-md"
      style={{ borderColor: "var(--gray-200)", background: "white" }}
    >
      <div className="flex items-start gap-3">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: soft }}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold" style={{ color: "var(--gray-900)" }}>{title}</h3>
            <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" style={{ color }} />
          </div>
          <p className="text-xs leading-relaxed mt-1" style={{ color: "var(--gray-500)" }}>{description}</p>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {tags.map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold" style={{ background: soft, color }}>
                  <SupportingIcon className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </a>
  );
}
