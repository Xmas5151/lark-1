import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { toast } from "sonner";
import { Save, Target, TrendingUp, BookOpen, Calculator, Globe, FlaskConical } from "lucide-react";

type ScienceSubject = "physics" | "chemistry" | "biology";

const scienceOptions: { value: ScienceSubject; label: string }[] = [
  { value: "physics", label: "物理" },
  { value: "chemistry", label: "化学" },
  { value: "biology", label: "生物" },
];

const ENGLISH_NO_SCORE = "none";
const ENGLISH_TOEFL_BAND = "TOEFL_BAND";

const TOEFL_BAND_TO_ESTIMATED_TOTAL: Record<string, number> = {
  "1": 0,
  "1.5": 12,
  "2": 24,
  "2.5": 34,
  "3": 44,
  "3.5": 58,
  "4": 80,
  "4.5": 86,
  "5": 95,
  "5.5": 107,
  "6": 114,
};

function normalizeToeflBand(value: number) {
  return Math.min(6, Math.max(1, Math.round(value * 2) / 2));
}

function toeflBandToEstimatedTotal(value: number | null) {
  if (value === null) return null;
  const normalizedBand = normalizeToeflBand(value).toString();
  return TOEFL_BAND_TO_ESTIMATED_TOTAL[normalizedBand] ?? null;
}

function toeflTotalToBand(value: number | null) {
  if (value === null) return null;
  const entries = Object.entries(TOEFL_BAND_TO_ESTIMATED_TOTAL).map(([band, total]) => ({
    band: Number(band),
    total,
  }));
  return entries.reduce((closest, current) =>
    Math.abs(current.total - value) < Math.abs(closest.total - value) ? current : closest,
  entries[0]).band;
}

function ScoreCard({
  label,
  icon: Icon,
  target,
  score,
  maxScore,
  onTargetChange,
  onScoreChange,
}: {
  label: string;
  icon: typeof BookOpen;
  target: number | null;
  score: number | null;
  maxScore: number;
  onTargetChange: (v: number | null) => void;
  onScoreChange: (v: number | null) => void;
}) {
  const hasTarget = target !== null && target > 0;
  const hasScore = score !== null;
  const progress = hasTarget && hasScore ? Math.min(100, Math.round((score / target) * 100)) : 0;
  const progressColor = !hasScore ? "var(--gray-300)" : progress >= 100 ? "var(--blue)" : progress >= 70 ? "#22c55e" : progress >= 40 ? "#f59e0b" : "var(--red)";

  return (
    <div className="rounded-xl border p-4" style={{ background: "white", borderColor: "var(--gray-200)" }}>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-sm font-semibold" style={{ color: "var(--gray-900)" }}>{label}</span>
        <span className="ml-auto text-[10px] font-mono" style={{ color: "var(--gray-400)" }}>满分 {maxScore}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>
            <Target className="w-3 h-3 inline mr-1" />目标分
          </label>
          <input
            type="number"
            min={0}
            max={maxScore}
            value={target ?? ""}
            onChange={(e) => onTargetChange(e.target.value ? Number(e.target.value) : null)}
            placeholder="设置目标"
            className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            style={{ borderColor: "var(--gray-200)" }}
          />
        </div>
        <div>
          <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>
            <TrendingUp className="w-3 h-3 inline mr-1" />实际得分（选填）
          </label>
          <input
            type="number"
            min={0}
            max={maxScore}
            value={score ?? ""}
            onChange={(e) => onScoreChange(e.target.value ? Number(e.target.value) : null)}
            placeholder="选填"
            className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            style={{ borderColor: "var(--gray-200)" }}
          />
        </div>
      </div>

      {/* 进度条 */}
      {hasTarget && (
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px]" style={{ color: "var(--gray-400)" }}>达标进度</span>
            <span className="text-[10px] font-mono font-semibold" style={{ color: progressColor }}>{hasScore ? `${progress}%` : "待填写"}</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--gray-100)" }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${hasScore ? Math.min(100, progress) : 0}%`, background: progressColor }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function EjuProgress() {
  const { user } = useAuth();
  const subject = user?.subject ?? "liberal_arts";

  const { data: ejuData, isLoading } = trpc.ejuProgress.get.useQuery();
  const saveMutation = trpc.ejuProgress.save.useMutation({
    onSuccess: () => toast.success("学习进度已保存"),
    onError: (err) => toast.error("保存失败", { description: err.message }),
  });

  // 文科字段
  const [jpTarget, setJpTarget] = useState<number | null>(null);
  const [jpScore, setJpScore] = useState<number | null>(null);
  const [socialTarget, setSocialTarget] = useState<number | null>(null);
  const [socialScore, setSocialScore] = useState<number | null>(null);
  const [math1Target, setMath1Target] = useState<number | null>(null);
  const [math1Score, setMath1Score] = useState<number | null>(null);

  // 理科字段
  const [scienceSubject1, setScienceSubject1] = useState<ScienceSubject | null>(null);
  const [scienceSubject2, setScienceSubject2] = useState<ScienceSubject | null>(null);
  const [science1Target, setScience1Target] = useState<number | null>(null);
  const [science1Score, setScience1Score] = useState<number | null>(null);
  const [science2Target, setScience2Target] = useState<number | null>(null);
  const [science2Score, setScience2Score] = useState<number | null>(null);
  const [math2Target, setMath2Target] = useState<number | null>(null);
  const [math2Score, setMath2Score] = useState<number | null>(null);

  // 英语
  const [englishType, setEnglishType] = useState<string | null>(null);
  const [englishTarget, setEnglishTarget] = useState<number | null>(null);
  const [englishScore, setEnglishScore] = useState<number | null>(null);

  // 加载数据
  useEffect(() => {
    if (ejuData) {
      setJpTarget(ejuData.jpTarget);
      setJpScore(ejuData.jpScore);
      setSocialTarget(ejuData.socialTarget);
      setSocialScore(ejuData.socialScore);
      setMath1Target(ejuData.math1Target);
      setMath1Score(ejuData.math1Score);
      setScienceSubject1(ejuData.scienceSubject1 as ScienceSubject | null);
      setScienceSubject2(ejuData.scienceSubject2 as ScienceSubject | null);
      setScience1Target(ejuData.science1Target);
      setScience1Score(ejuData.science1Score);
      setScience2Target(ejuData.science2Target);
      setScience2Score(ejuData.science2Score);
      setMath2Target(ejuData.math2Target);
      setMath2Score(ejuData.math2Score);
      setEnglishType(ejuData.englishType);
      if (ejuData.englishType === ENGLISH_TOEFL_BAND) {
        setEnglishTarget(toeflTotalToBand(ejuData.englishTarget));
        setEnglishScore(toeflTotalToBand(ejuData.englishScore));
      } else {
        setEnglishTarget(ejuData.englishTarget);
        setEnglishScore(ejuData.englishScore);
      }
    }
  }, [ejuData]);

  const hasNoEnglishScore = englishType === ENGLISH_NO_SCORE;
  const isToeflBandScore = englishType === ENGLISH_TOEFL_BAND;
  const englishInputMin = isToeflBandScore ? 1 : 0;
  const englishInputMax = isToeflBandScore ? 6 : 120;
  const englishInputStep = isToeflBandScore ? 0.5 : 1;
  const englishInputPlaceholder = hasNoEnglishScore ? "无成绩" : isToeflBandScore ? "1-6" : "0-120";

  const handleEnglishTypeChange = (value: string | null) => {
    if (value === ENGLISH_NO_SCORE) {
      setEnglishType(value);
      setEnglishTarget(null);
      setEnglishScore(null);
      return;
    }

    if (value === ENGLISH_TOEFL_BAND) {
      setEnglishTarget((current) => toeflTotalToBand(current));
      setEnglishScore((current) => toeflTotalToBand(current));
    } else if (englishType === ENGLISH_TOEFL_BAND) {
      setEnglishTarget((current) => toeflBandToEstimatedTotal(current));
      setEnglishScore((current) => toeflBandToEstimatedTotal(current));
    }

    setEnglishType(value);
  };

  const handleSave = () => {
    const savedEnglishTarget = isToeflBandScore ? toeflBandToEstimatedTotal(englishTarget) : englishTarget;
    const savedEnglishScore = isToeflBandScore ? toeflBandToEstimatedTotal(englishScore) : englishScore;

    saveMutation.mutate({
      subject: subject as "liberal_arts" | "science",
      jpTarget, jpScore,
      socialTarget, socialScore,
      math1Target, math1Score,
      scienceSubject1, scienceSubject2,
      science1Target, science1Score,
      science2Target, science2Score,
      math2Target, math2Score,
      englishType,
      englishTarget: hasNoEnglishScore ? null : savedEnglishTarget,
      englishScore: hasNoEnglishScore ? null : savedEnglishScore,
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  // 计算总分
  const targetScores = subject === "liberal_arts"
    ? [jpTarget, socialTarget, math1Target]
    : [jpTarget, science1Target, science2Target, math2Target];
  const actualScores = subject === "liberal_arts"
    ? [jpScore, socialScore, math1Score]
    : [jpScore, science1Score, science2Score, math2Score];
  const totalTarget = targetScores.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  const totalScore = actualScores.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  const hasAnyActualScore = actualScores.some((value) => value !== null);
  const hasReachedTarget = hasAnyActualScore && totalTarget > 0 && totalScore >= totalTarget;

  return (
    <div className="space-y-6">
      {/* 总览卡片 */}
      <div className="rounded-2xl border p-5" style={{ background: "white", borderColor: "var(--gray-200)" }}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold" style={{ color: "var(--gray-900)" }}>EJU 学习进度</h2>
            <p className="text-xs mt-1" style={{ color: "var(--gray-500)" }}>
              {subject === "liberal_arts" ? "文科：日语 + 文综 + 数学1" : "理科：日语 + 理综（三选二）+ 数学2"}
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={saveMutation.isPending}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition disabled:opacity-50"
            style={{ background: "var(--blue)" }}
          >
            <Save className="w-3.5 h-3.5" />
            {saveMutation.isPending ? "保存中..." : "保存"}
          </button>
        </div>

        {/* 总分概览 */}
        <div className="grid grid-cols-3 gap-3 mb-2">
          <div className="rounded-lg p-3 text-center" style={{ background: "var(--blue-soft)" }}>
            <div className="text-[10px] font-medium" style={{ color: "var(--blue)" }}>目标总分</div>
            <div className="text-xl font-bold mt-0.5" style={{ color: "var(--blue)" }}>{totalTarget || "—"}</div>
          </div>
          <div className="rounded-lg p-3 text-center" style={{ background: "var(--gray-100)" }}>
            <div className="text-[10px] font-medium" style={{ color: "var(--gray-500)" }}>当前总分</div>
            <div className="text-xl font-bold mt-0.5" style={{ color: "var(--gray-900)" }}>{hasAnyActualScore ? totalScore : "—"}</div>
          </div>
          <div className="rounded-lg p-3 text-center" style={{ background: !hasAnyActualScore ? "var(--gray-100)" : hasReachedTarget ? "rgba(34,197,94,0.08)" : "var(--red-soft)" }}>
            <div className="text-[10px] font-medium" style={{ color: !hasAnyActualScore ? "var(--gray-500)" : hasReachedTarget ? "#16a34a" : "var(--red)" }}>差距</div>
            <div className="text-xl font-bold mt-0.5" style={{ color: !hasAnyActualScore ? "var(--gray-900)" : hasReachedTarget ? "#16a34a" : "var(--red)" }}>
              {totalTarget > 0 && hasAnyActualScore ? (totalScore >= totalTarget ? "已达标" : `−${totalTarget - totalScore}`) : "—"}
            </div>
          </div>
        </div>
      </div>

      {/* 各科目卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 日语 - 文理通用 */}
        <ScoreCard
          label="日语（読解·聴力·聴読·記述）"
          icon={BookOpen}
          target={jpTarget}
          score={jpScore}
          maxScore={450}
          onTargetChange={setJpTarget}
          onScoreChange={setJpScore}
        />

        {subject === "liberal_arts" ? (
          <>
            <ScoreCard
              label="文综（総合科目）"
              icon={Globe}
              target={socialTarget}
              score={socialScore}
              maxScore={200}
              onTargetChange={setSocialTarget}
              onScoreChange={setSocialScore}
            />
            <ScoreCard
              label="数学1（文系数学）"
              icon={Calculator}
              target={math1Target}
              score={math1Score}
              maxScore={200}
              onTargetChange={setMath1Target}
              onScoreChange={setMath1Score}
            />
          </>
        ) : (
          <>
            {/* 理科选科 */}
            <div className="rounded-xl border p-4" style={{ background: "white", borderColor: "var(--gray-200)" }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                  <FlaskConical className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold" style={{ color: "var(--gray-900)" }}>理综选科（三选二）</span>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>科目一</label>
                  <select
                    value={scienceSubject1 ?? ""}
                    onChange={(e) => setScienceSubject1(e.target.value as ScienceSubject || null)}
                    className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none"
                    style={{ borderColor: "var(--gray-200)" }}
                  >
                    <option value="">请选择</option>
                    {scienceOptions.filter(o => o.value !== scienceSubject2).map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>科目二</label>
                  <select
                    value={scienceSubject2 ?? ""}
                    onChange={(e) => setScienceSubject2(e.target.value as ScienceSubject || null)}
                    className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none"
                    style={{ borderColor: "var(--gray-200)" }}
                  >
                    <option value="">请选择</option>
                    {scienceOptions.filter(o => o.value !== scienceSubject1).map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>
                    {scienceSubject1 ? scienceOptions.find(o => o.value === scienceSubject1)?.label : "科目一"}目标
                  </label>
                  <input
                    type="number" min={0} max={100}
                    value={science1Target ?? ""}
                    onChange={(e) => setScience1Target(e.target.value ? Number(e.target.value) : null)}
                    placeholder="0-100"
                    className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none"
                    style={{ borderColor: "var(--gray-200)" }}
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>
                    {scienceSubject1 ? scienceOptions.find(o => o.value === scienceSubject1)?.label : "科目一"}得分（选填）
                  </label>
                  <input
                    type="number" min={0} max={100}
                    value={science1Score ?? ""}
                    onChange={(e) => setScience1Score(e.target.value ? Number(e.target.value) : null)}
                    placeholder="选填"
                    className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none"
                    style={{ borderColor: "var(--gray-200)" }}
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>
                    {scienceSubject2 ? scienceOptions.find(o => o.value === scienceSubject2)?.label : "科目二"}目标
                  </label>
                  <input
                    type="number" min={0} max={100}
                    value={science2Target ?? ""}
                    onChange={(e) => setScience2Target(e.target.value ? Number(e.target.value) : null)}
                    placeholder="0-100"
                    className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none"
                    style={{ borderColor: "var(--gray-200)" }}
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>
                    {scienceSubject2 ? scienceOptions.find(o => o.value === scienceSubject2)?.label : "科目二"}得分（选填）
                  </label>
                  <input
                    type="number" min={0} max={100}
                    value={science2Score ?? ""}
                    onChange={(e) => setScience2Score(e.target.value ? Number(e.target.value) : null)}
                    placeholder="选填"
                    className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none"
                    style={{ borderColor: "var(--gray-200)" }}
                  />
                </div>
              </div>
            </div>
            <ScoreCard
              label="数学2（理系数学）"
              icon={Calculator}
              target={math2Target}
              score={math2Score}
              maxScore={200}
              onTargetChange={setMath2Target}
              onScoreChange={setMath2Score}
            />
          </>
        )}

        {/* 英语 */}
        <div className="rounded-xl border p-4" style={{ background: "white", borderColor: "var(--gray-200)" }}>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
              <Globe className="w-4 h-4" />
            </div>
            <span className="text-sm font-semibold" style={{ color: "var(--gray-900)" }}>英语成绩（选填）</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>考试类型</label>
              <select
                value={englishType ?? ""}
                onChange={(e) => handleEnglishTypeChange(e.target.value || null)}
                className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none"
                style={{ borderColor: "var(--gray-200)" }}
              >
                <option value="">请选择</option>
                <option value={ENGLISH_NO_SCORE}>无成绩</option>
                <option value="TOEFL">TOEFL（0-120）</option>
                <option value={ENGLISH_TOEFL_BAND}>TOEFL iBT 新版（1-6）</option>
                <option value="IELTS">IELTS</option>
                <option value="TOEIC">TOEIC</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>{isToeflBandScore ? "目标 Band（选填）" : "目标分（选填）"}</label>
              <input
                type="number" min={englishInputMin} max={englishInputMax} step={englishInputStep}
                value={englishTarget ?? ""}
                onChange={(e) => setEnglishTarget(e.target.value ? Number(e.target.value) : null)}
                placeholder={englishInputPlaceholder}
                disabled={hasNoEnglishScore}
                className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                style={{ borderColor: "var(--gray-200)" }}
              />
            </div>
            <div>
              <label className="text-[11px] font-medium mb-1 block" style={{ color: "var(--gray-500)" }}>{isToeflBandScore ? "实际 Band（选填）" : "实际得分（选填）"}</label>
              <input
                type="number" min={englishInputMin} max={englishInputMax} step={englishInputStep}
                value={englishScore ?? ""}
                onChange={(e) => setEnglishScore(e.target.value ? Number(e.target.value) : null)}
                placeholder={englishInputPlaceholder}
                disabled={hasNoEnglishScore}
                className="w-full px-2.5 py-1.5 text-sm rounded-lg border outline-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
                style={{ borderColor: "var(--gray-200)" }}
              />
            </div>
          </div>
          {isToeflBandScore && (
            <p className="text-[11px] mt-2 leading-relaxed" style={{ color: "var(--gray-500)" }}>
              新版 TOEFL iBT Band 以 1–6 填写，保存和 AI 推荐时自动折算为 0–120 等效分；例如 Band 4 约按 80 分处理。
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
