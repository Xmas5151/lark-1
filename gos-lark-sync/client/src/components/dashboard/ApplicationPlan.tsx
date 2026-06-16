import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import {
  Sparkles, Library, Plus, Trash2, School, FileText, Mic,
  ChevronDown, ChevronUp, Search, Filter, Loader2, AlertCircle,
} from "lucide-react";
import type { University, FacultyInfo } from "@/data/universities";
import { useUniversitiesData } from "@/hooks/useLarkData";

type SubTab = "ai" | "library";
type TierFilter = "all" | "reach" | "match" | "safety";

const tierLabels: Record<string, { label: string; color: string; bg: string }> = {
  reach: { label: "冲刺", color: "var(--red)", bg: "var(--red-soft)" },
  match: { label: "匹配", color: "var(--blue)", bg: "var(--blue-soft)" },
  safety: { label: "保底", color: "#16a34a", bg: "rgba(34,197,94,0.08)" },
};

const tierDisplayOrder: Array<"reach" | "match" | "safety"> = ["reach", "match", "safety"];
const recommendationBasisLabels: Record<"actual" | "target", string> = {
  actual: "实际得分",
  target: "目标分数",
};

function isFilledScore(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function pickRecommendationScores(subject: string, ejuData: any) {
  const isScience = subject === "science";
  const actualScores = isScience
    ? [ejuData?.jpScore, ejuData?.science1Score, ejuData?.science2Score, ejuData?.math2Score]
    : [ejuData?.jpScore, ejuData?.socialScore, ejuData?.math1Score];
  const targetScores = isScience
    ? [ejuData?.jpTarget, ejuData?.science1Target, ejuData?.science2Target, ejuData?.math2Target]
    : [ejuData?.jpTarget, ejuData?.socialTarget, ejuData?.math1Target];
  const scoreBasis: "actual" | "target" = actualScores.some(isFilledScore) ? "actual" : "target";
  const source = scoreBasis === "actual" ? "Score" : "Target";

  return {
    scoreBasis,
    hasScores: scoreBasis === "actual" ? actualScores.some(isFilledScore) : targetScores.some(isFilledScore),
    jpScore: ejuData?.[`jp${source}`] ?? undefined,
    socialScore: ejuData?.[`social${source}`] ?? undefined,
    math1Score: ejuData?.[`math1${source}`] ?? undefined,
    science1Score: ejuData?.[`science1${source}`] ?? undefined,
    science2Score: ejuData?.[`science2${source}`] ?? undefined,
    math2Score: ejuData?.[`math2${source}`] ?? undefined,
    englishScore: ejuData?.[`english${source}`] ?? undefined,
  };
}

export default function ApplicationPlanModule() {
  const { universities } = useUniversitiesData();
  const { user } = useAuth();
  const [subTab, setSubTab] = useState<SubTab>("ai");

  const { data: plans = [], refetch: refetchPlans } = trpc.applicationPlan.list.useQuery();
  const { data: ejuData } = trpc.ejuProgress.get.useQuery();

  const addMutation = trpc.applicationPlan.add.useMutation({
    onSuccess: () => { refetchPlans(); toast.success("已添加到报考计划"); },
    onError: (err) => toast.error(err.message),
  });
  const removeMutation = trpc.applicationPlan.remove.useMutation({
    onSuccess: () => { refetchPlans(); toast.success("已移除"); },
    onError: (err) => toast.error(err.message),
  });

  const planCount = plans.length;
  const canAdd = planCount < 10;

  const handleAdd = (item: {
    university: string; faculty: string; dept?: string;
    tier: "reach" | "match" | "safety"; source: "ai_recommend" | "manual";
    hasMotivationLetter?: number; hasInterview?: number;
  }) => {
    if (!canAdd) { toast.error("报考计划最多10所院校"); return; }
    // 检查重复
    if (plans.some(p => p.university === item.university && p.faculty === item.faculty)) {
      toast.error("该院校专业已在报考计划中");
      return;
    }
    addMutation.mutate(item);
  };

  return (
    <div className="space-y-6">
      {/* 已选计划概览 */}
      <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--gray-200)" }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold" style={{ color: "var(--gray-900)" }}>我的报考计划</h2>
            <p className="text-xs mt-1" style={{ color: "var(--gray-500)" }}>
              已选 <span className="font-semibold" style={{ color: planCount >= 10 ? "var(--red)" : "var(--blue)" }}>{planCount}</span>/10 所
            </p>
          </div>
          <div className="flex gap-2">
            {Object.entries(tierLabels).map(([key, cfg]) => {
              const count = plans.filter(p => p.tier === key).length;
              return (
                <span key={key} className="px-2 py-1 rounded text-[10px] font-semibold" style={{ background: cfg.bg, color: cfg.color }}>
                  {cfg.label} {count}
                </span>
              );
            })}
          </div>
        </div>

        {plans.length === 0 ? (
          <div className="text-center py-8">
            <School className="w-10 h-10 mx-auto mb-2" style={{ color: "var(--gray-300)" }} />
            <p className="text-sm" style={{ color: "var(--gray-400)" }}>还没有添加院校，请通过 AI 推荐或院校库添加</p>
          </div>
        ) : (
          <div className="space-y-2">
            {plans.map((plan) => {
              const cfg = tierLabels[plan.tier] || tierLabels.match;
              return (
                <div key={plan.id} className="flex items-center gap-3 p-3 rounded-lg border" style={{ borderColor: "var(--gray-100)" }}>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ background: cfg.bg, color: cfg.color }}>
                    {cfg.label}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate" style={{ color: "var(--gray-900)" }}>{plan.university}</div>
                    <div className="text-xs truncate" style={{ color: "var(--gray-500)" }}>{plan.faculty}{plan.dept ? ` · ${plan.dept}` : ""}</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {plan.hasMotivationLetter === 1 && (
                      <span className="w-5 h-5 rounded flex items-center justify-center" style={{ background: "var(--blue-soft)" }} title="需要志望理由书">
                        <FileText className="w-3 h-3" style={{ color: "var(--blue)" }} />
                      </span>
                    )}
                    {plan.hasInterview === 1 && (
                      <span className="w-5 h-5 rounded flex items-center justify-center" style={{ background: "var(--red-soft)" }} title="需要面试">
                        <Mic className="w-3 h-3" style={{ color: "var(--red)" }} />
                      </span>
                    )}
                    <button
                      onClick={() => removeMutation.mutate({ id: plan.id })}
                      className="w-6 h-6 rounded flex items-center justify-center transition hover:bg-red-50"
                      style={{ color: "var(--gray-400)" }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 子 Tab：AI推荐 / 院校库 */}
      <div className="flex gap-2 p-1 rounded-lg" style={{ background: "var(--gray-100)" }}>
        <button
          onClick={() => setSubTab("ai")}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-medium transition"
          style={{
            background: subTab === "ai" ? "white" : "transparent",
            color: subTab === "ai" ? "var(--blue)" : "var(--gray-500)",
            boxShadow: subTab === "ai" ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
          }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          AI 推荐院校
        </button>
        <button
          onClick={() => setSubTab("library")}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-medium transition"
          style={{
            background: subTab === "library" ? "white" : "transparent",
            color: subTab === "library" ? "var(--blue)" : "var(--gray-500)",
            boxShadow: subTab === "library" ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
          }}
        >
          <Library className="w-3.5 h-3.5" />
          院校库
        </button>
      </div>

      {subTab === "ai" ? (
        <AiRecommendSection
          subject={user?.subject ?? "liberal_arts"}
          ejuData={ejuData}
          onAdd={handleAdd}
          existingPlans={plans}
          canAdd={canAdd}
        />
      ) : (
        <UniversityLibrary
          onAdd={handleAdd}
          existingPlans={plans}
          canAdd={canAdd}
          universities={universities}
        />
      )}
    </div>
  );
}

// ─── AI 推荐子模块 ────────────────────────────────────────────────────────────
function AiRecommendSection({
  subject, ejuData, onAdd, existingPlans, canAdd,
}: {
  subject: string;
  ejuData: any;
  onAdd: (item: any) => void;
  existingPlans: any[];
  canAdd: boolean;
}) {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const aiMutation = trpc.applicationPlan.aiRecommend.useMutation({
    onSuccess: (data) => {
      setRecommendations(data.recommendations);
      if (data.recommendations.length === 0) toast.info("暂无推荐结果，请先填写学习进度");
    },
    onError: (err) => toast.error(err.message),
  });

  const recommendationScores = pickRecommendationScores(subject, ejuData);
  const hasScores = Boolean(ejuData && recommendationScores.hasScores);
  const groupedRecommendations = tierDisplayOrder.map((tier) => ({
    tier,
    items: recommendations.filter((rec) => rec.tier === tier),
  })).filter((group) => group.items.length > 0);

  const handleGenerate = () => {
    aiMutation.mutate({
      subject: subject as "liberal_arts" | "science",
      jpScore: recommendationScores.jpScore,
      socialScore: recommendationScores.socialScore,
      math1Score: recommendationScores.math1Score,
      science1Score: recommendationScores.science1Score,
      science2Score: recommendationScores.science2Score,
      math2Score: recommendationScores.math2Score,
      englishScore: recommendationScores.englishScore,
      scoreBasis: recommendationScores.scoreBasis,
      scienceSubject1: ejuData?.scienceSubject1 ?? undefined,
      scienceSubject2: ejuData?.scienceSubject2 ?? undefined,
    });
  };

  return (
    <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--gray-200)" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-bold" style={{ color: "var(--gray-900)" }}>AI 智能推荐</h3>
          <p className="text-xs mt-1" style={{ color: "var(--gray-500)" }}>
                          优先按实际得分推荐；未填写实际得分时，自动按目标分数推荐冲刺/匹配/保底校

          </p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={aiMutation.isPending || !hasScores}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition disabled:opacity-50"
          style={{ background: "linear-gradient(135deg, var(--blue) 0%, #4C9EFF 100%)" }}
        >
          {aiMutation.isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          {aiMutation.isPending ? "生成中..." : "生成推荐"}
        </button>
      </div>

      {!hasScores && (
        <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: "rgba(245,158,11,0.08)" }}>
          <AlertCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#f59e0b" }} />
          <span className="text-xs" style={{ color: "#92400e" }}>请先在「学习进度」中填写实际得分或目标分数后再使用 AI 推荐</span>
        </div>
      )}

      {recommendations.length > 0 && (
        <div className="space-y-4 mt-4">
          <div className="text-[11px] rounded-lg px-3 py-2" style={{ background: "var(--gray-50)", color: "var(--gray-500)" }}>
            本次推荐依据：<span className="font-semibold" style={{ color: "var(--blue)" }}>{recommendationBasisLabels[recommendationScores.scoreBasis]}</span>
          </div>
          {groupedRecommendations.map((group) => {
            const cfg = tierLabels[group.tier] || tierLabels.match;
            return (
              <div key={group.tier} className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold" style={{ background: cfg.bg, color: cfg.color }}>{cfg.label}校</span>
                  <span className="text-[11px]" style={{ color: "var(--gray-400)" }}>{group.items.length} 所推荐</span>
                </div>
                {group.items.map((rec, idx) => {
                  const alreadyAdded = existingPlans.some(p => p.university === rec.university && p.faculty === rec.faculty);
                  return (
                    <div key={`${group.tier}-${idx}`} className="flex items-center gap-3 p-3 rounded-lg border" style={{ borderColor: "var(--gray-100)" }}>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold flex-shrink-0" style={{ background: cfg.bg, color: cfg.color }}>
                        {cfg.label}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate" style={{ color: "var(--gray-900)" }}>{rec.university}</div>
                        <div className="text-xs truncate" style={{ color: "var(--gray-500)" }}>{rec.faculty}{rec.dept ? ` · ${rec.dept}` : ""}</div>
                        {rec.reason && <div className="text-[10px] mt-0.5 truncate" style={{ color: "var(--gray-400)" }}>{rec.reason}</div>}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {rec.hasMotivationLetter === 1 && <span title="需志望理由书"><FileText className="w-3.5 h-3.5" style={{ color: "var(--blue)" }} /></span>}
                        {rec.hasInterview === 1 && <span title="需面试"><Mic className="w-3.5 h-3.5" style={{ color: "var(--red)" }} /></span>}
                        <button
                          onClick={() => onAdd({
                            university: rec.university,
                            faculty: rec.faculty,
                            dept: rec.dept,
                            tier: rec.tier,
                            source: "ai_recommend" as const,
                            hasMotivationLetter: rec.hasMotivationLetter ?? 0,
                            hasInterview: rec.hasInterview ?? 0,
                          })}
                          disabled={alreadyAdded || !canAdd}
                          className="flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold transition disabled:opacity-40"
                          style={{ background: alreadyAdded ? "var(--gray-100)" : "var(--blue-soft)", color: alreadyAdded ? "var(--gray-400)" : "var(--blue)" }}
                        >
                          {alreadyAdded ? "已添加" : <><Plus className="w-3 h-3" />添加</>}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── 院校库子模块 ──────────────────────────────────────────────────────────────
function addMutationDisabled(existingPlans: any[], university: string, faculty: string) {
  const uni = university.trim();
  const fac = faculty.trim();
  return Boolean(uni && fac && existingPlans.some(p => p.university === uni && p.faculty === fac));
}

function UniversityLibrary({
  onAdd, existingPlans, canAdd, universities,
}: {
  onAdd: (item: any) => void;
  existingPlans: any[];
  canAdd: boolean;
  universities: University[];
}) {
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [expandedUni, setExpandedUni] = useState<string | null>(null);
  const [manualUniversity, setManualUniversity] = useState("");
  const [manualFaculty, setManualFaculty] = useState("");
  const [manualDept, setManualDept] = useState("");
  const [manualTier, setManualTier] = useState<"reach" | "match" | "safety">("match");
  const [manualHasMotivationLetter, setManualHasMotivationLetter] = useState(true);
  const [manualHasInterview, setManualHasInterview] = useState(true);

  // 过滤院校
  const filtered = universities.filter((uni) => {
    if (search && !uni.name.includes(search) && !uni.faculties.some(f => f.faculty.includes(search) || f.dept.includes(search))) {
      return false;
    }
    if (tierFilter !== "all") {
      const tierMap: Record<string, string> = { reach: "顶尖", match: "高等级", safety: "中位校" };
      // 保底校 includes 中位校 and 保底校
      if (tierFilter === "safety" && uni.tier !== "中位校" && uni.tier !== "保底校") return false;
      else if (tierFilter === "reach" && uni.tier !== "顶尖") return false;
      else if (tierFilter === "match" && uni.tier !== "高等级") return false;
    }
    return true;
  });

  const mapTier = (uniTier: string): "reach" | "match" | "safety" => {
    if (uniTier === "顶尖") return "reach";
    if (uniTier === "高等级") return "match";
    return "safety";
  };

  const handleManualAdd = () => {
    const university = manualUniversity.trim();
    const faculty = manualFaculty.trim();
    const dept = manualDept.trim();
    if (!university || !faculty) {
      toast.error("请填写大学名和学部名");
      return;
    }
    onAdd({
      university,
      faculty,
      dept: dept || undefined,
      tier: "match",
      source: "manual" as const,
      hasMotivationLetter: 1,
      hasInterview: 1,
      notes: "学生通过其他入口手动添加",
    });
  };

  return (
    <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--gray-200)" }}>
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--gray-400)" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索院校或专业..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none transition focus:border-blue-400"
            style={{ borderColor: "var(--gray-200)" }}
          />
        </div>
        <div className="flex gap-1">
          {[
            { key: "all", label: "全部" },
            { key: "reach", label: "顶尖" },
            { key: "match", label: "高等级" },
            { key: "safety", label: "中位/保底" },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => setTierFilter(item.key as TierFilter)}
              className="px-2 py-1 rounded text-[11px] font-medium transition"
              style={{
                background: tierFilter === item.key ? "var(--blue-soft)" : "transparent",
                color: tierFilter === item.key ? "var(--blue)" : "var(--gray-500)",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 rounded-xl border p-4" style={{ background: "var(--gray-50)", borderColor: "var(--gray-200)" }}>
        <p className="text-xs mb-3" style={{ color: "var(--gray-500)" }}>找不到目标院校？填写大学名和学部名手动添加。</p>
        <div className="flex gap-2 flex-wrap">
          <input
            value={manualUniversity}
            onChange={(e) => setManualUniversity(e.target.value)}
            placeholder="大学名"
            className="flex-1 min-w-[120px] px-3 py-2 text-sm rounded-lg border outline-none transition focus:border-blue-400"
            style={{ borderColor: "var(--gray-200)", background: "white" }}
          />
          <input
            value={manualFaculty}
            onChange={(e) => setManualFaculty(e.target.value)}
            placeholder="学部名"
            className="flex-1 min-w-[120px] px-3 py-2 text-sm rounded-lg border outline-none transition focus:border-blue-400"
            style={{ borderColor: "var(--gray-200)", background: "white" }}
          />
          <button
            type="button"
            onClick={handleManualAdd}
            disabled={!manualUniversity.trim() || !manualFaculty.trim() || addMutationDisabled(existingPlans, manualUniversity, manualFaculty)}
            className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition disabled:opacity-40"
            style={{ background: "var(--blue-soft)", color: "var(--blue)", whiteSpace: "nowrap" }}
          >
            <Plus className="w-3.5 h-3.5" />
            {addMutationDisabled(existingPlans, manualUniversity, manualFaculty) ? "已添加" : "添加"}
          </button>
        </div>
      </div>

      <div className="space-y-2 max-h-[500px] overflow-y-auto">
        {filtered.slice(0, 30).map((uni) => (
          <div key={uni.id} className="border rounded-lg" style={{ borderColor: "var(--gray-100)" }}>
            <button
              onClick={() => setExpandedUni(expandedUni === uni.id ? null : uni.id)}
              className="w-full flex items-center gap-3 p-3 text-left"
            >
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{
                background: tierLabels[mapTier(uni.tier)]?.bg,
                color: tierLabels[mapTier(uni.tier)]?.color,
              }}>
                {uni.tier}
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-sm font-medium" style={{ color: "var(--gray-900)" }}>{uni.name}</span>
                <span className="text-[10px] ml-2" style={{ color: "var(--gray-400)" }}>{uni.type} · {uni.region} · {uni.faculties.length}个学部</span>
              </div>
              {expandedUni === uni.id ? <ChevronUp className="w-4 h-4" style={{ color: "var(--gray-400)" }} /> : <ChevronDown className="w-4 h-4" style={{ color: "var(--gray-400)" }} />}
            </button>

            {expandedUni === uni.id && (
              <div className="px-3 pb-3 space-y-1.5">
                {uni.faculties.map((fac, idx) => {
                  const displayDept = [fac.dept, fac.batch].filter(Boolean).join(" · ");
                  const alreadyAdded = existingPlans.some(p => p.university === uni.name && p.faculty === fac.faculty && p.dept === displayDept);
                  const hasML = fac.motivationLetter === "需要" ? 1 : 0;
                  const hasIV = fac.examType?.includes("面试") ? 1 : 0;
                  return (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded-md" style={{ background: "var(--gray-50)" }}>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium truncate" style={{ color: "var(--gray-700)" }}>{fac.faculty}{displayDept && ` · ${displayDept}`}</div>
                        <div className="text-[10px] flex items-center gap-2 mt-0.5" style={{ color: "var(--gray-400)" }}>
                          {fac.batch && <span>{fac.batch}</span>}
                          {fac.scoreMin && <span>合格线≥{fac.scoreMin}</span>}
                          {fac.stats?.[0] && <span>合格率{fac.stats[0].rate}</span>}
                          {hasML === 1 && <span style={{ color: "var(--blue)" }}>志望理由书</span>}
                          {hasIV === 1 && <span style={{ color: "var(--red)" }}>面试</span>}
                        </div>
                      </div>
                      <button
                        onClick={() => onAdd({
                          university: uni.name,
                          faculty: fac.faculty,
                          dept: displayDept,
                          tier: mapTier(uni.tier),
                          source: "manual" as const,
                          hasMotivationLetter: hasML,
                          hasInterview: hasIV,
                        })}
                        disabled={alreadyAdded || !canAdd}
                        className="flex items-center gap-0.5 px-2 py-1 rounded text-[10px] font-semibold transition disabled:opacity-40"
                        style={{ background: alreadyAdded ? "var(--gray-100)" : "var(--blue-soft)", color: alreadyAdded ? "var(--gray-400)" : "var(--blue)" }}
                      >
                        {alreadyAdded ? "已添加" : <><Plus className="w-3 h-3" />添加</>}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8">
            <p className="text-sm" style={{ color: "var(--gray-400)" }}>没有找到匹配的院校</p>
          </div>
        )}
        {filtered.length > 30 && (
          <p className="text-center text-xs py-2" style={{ color: "var(--gray-400)" }}>
            显示前 30 所，请使用搜索缩小范围
          </p>
        )}
      </div>
    </div>
  );
}
