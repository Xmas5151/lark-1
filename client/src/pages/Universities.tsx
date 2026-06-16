// 院校库 — Apple × Notion × Linear 浅色风格
// 数据来源：2026年度学部文科升学信息一览 + 2027年度学部理科升学信息一览

import { useState, useMemo } from "react";
import { Search, ChevronDown, ChevronUp, X, TrendingDown, TrendingUp, BarChart2, Filter, GraduationCap } from "lucide-react";
import type { University, FacultyInfo } from "@/data/universities";
import { useUniversitiesData } from "@/hooks/useLarkData";

const regions = ["全部", "北海道", "东北", "关东", "中部", "关西", "中国", "四国", "九州"];
const universityTypes = ["全部", "国公立", "私立"];
const tierOptions = ["全部", "顶尖", "高等级", "中位校", "保底校"];

const tierColors: Record<string, { bg: string; text: string; border: string }> = {
  顶尖:   { bg: "var(--red-soft)",  text: "var(--red)",  border: "rgba(232,0,45,0.2)" },
  高等级: { bg: "var(--blue-soft)", text: "var(--blue)", border: "rgba(0,82,204,0.2)" },
  中位校: { bg: "#F0FDF4",          text: "#16A34A",     border: "rgba(22,163,74,0.2)" },
  保底校: { bg: "var(--gray-100)",  text: "var(--gray-500)", border: "var(--gray-300)" },
};

const typeStyles: Record<string, { bg: string; color: string }> = {
  国公立: { bg: "var(--blue)",      color: "#fff" },
  私立:   { bg: "var(--gray-100)",  color: "var(--gray-500)" },
};

function getUniversityTypeGroup(type: string) {
  return type === "私立" ? "私立" : "国公立";
}

function getEjuBadge(val: string) {
  if (!val || val === "无需提交") return null;
  if (val === "必须提交") return { label: "必须", color: "var(--red)" };
  if (val.includes("JLPT")) return { label: "可用JLPT", color: "var(--blue)" };
  if (val.includes("二选一")) return { label: "二选一", color: "#16A34A" };
  return { label: val.slice(0, 6), color: "var(--gray-500)" };
}

// 通用筛选按钮组
function FilterGroup({
  label,
  options,
  value,
  setter,
}: {
  label: string;
  options: string[];
  value: string;
  setter: (v: string) => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:gap-2 gap-1.5">
      <span
        className="text-xs font-semibold flex-shrink-0"
        style={{ color: "var(--gray-500)", minWidth: "3rem" }}
      >
        {label}
      </span>
      <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap">
        {options.map((opt) => (
        <button
          key={opt}
          onClick={() => setter(opt)}
          className="text-xs px-3 py-2 sm:px-2.5 sm:py-1 rounded-lg transition-all duration-150 flex-shrink-0 min-h-9 sm:min-h-0"
          style={{
            background: value === opt ? "var(--blue)" : "var(--gray-100)",
            color: value === opt ? "#fff" : "var(--gray-600)",
            fontWeight: value === opt ? 600 : 400,
            border: "none",
          }}
        >
          {opt}
        </button>
        ))}
      </div>
    </div>
  );
}

export default function Universities() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("全部");
  const [selectedType, setSelectedType] = useState("全部");
  const [selectedTier, setSelectedTier] = useState("全部");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const { universities } = useUniversitiesData();

  const filtered = useMemo(() => {
    return universities.filter((u) => {
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.faculties.some((f) => f.faculty.toLowerCase().includes(q) || f.dept.toLowerCase().includes(q));
      const matchRegion = selectedRegion === "全部" || u.region === selectedRegion;
      const matchType = selectedType === "全部" || getUniversityTypeGroup(u.type) === selectedType;
      const matchTier = selectedTier === "全部" || u.tier === selectedTier;
      return matchSearch && matchRegion && matchType && matchTier;
    });
  }, [searchQuery, selectedRegion, selectedType, selectedTier]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedRegion("全部");
    setSelectedType("全部");
    setSelectedTier("全部");
  };

  const activeFilterCount = [
    searchQuery,
    selectedRegion !== "全部" ? selectedRegion : "",
    selectedType !== "全部" ? selectedType : "",
    selectedTier !== "全部" ? selectedTier : "",
  ].filter(Boolean).length;

  const hasFilters = activeFilterCount > 0;

  return (
    <div className="min-h-screen" style={{ background: "var(--gray-50)" }}>

      {/* ── 浅色页头 ── */}
      <div
        className="relative overflow-hidden"
        style={{ background: "var(--white)", borderBottom: "1px solid var(--gray-200)" }}
      >
        {/* Linear 顶部彩线 */}
        <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
          <div className="flex items-start gap-3 sm:gap-4">
            <div
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "var(--blue-soft)" }}
            >
              <GraduationCap className="w-5 h-5" style={{ color: "var(--blue)" }} />
            </div>
            <div className="min-w-0">
              <div className="section-number mb-1">UNIVERSITY DATABASE</div>
              <h1
                className="font-bold mb-1.5"
                style={{ fontSize: "1.75rem", letterSpacing: "-0.03em", color: "var(--gray-900)" }}
              >
                院校库
              </h1>
              <p className="text-sm" style={{ color: "var(--gray-500)" }}>
                收录 {universities.length} 所大学 · {universities.reduce((s, u) => s + u.faculties.length, 0)} 条学部入试记录 · 数据基准：文科2026 / 理科2027
              </p>
              <div
                className="mt-3 flex sm:inline-flex items-start sm:items-center gap-2 text-xs px-3 py-2 sm:py-1.5 rounded-lg leading-relaxed"
                style={{
                  background: "rgba(232,0,45,0.06)",
                  border: "1px solid rgba(232,0,45,0.15)",
                  color: "var(--red)",
                }}
              >
                ⚠ 文科数据以2026年度实绩为基准，理科数据已导入2027年度信息；最终请以各大学官网最新募集要项为准
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── 筛选栏（顶部横排，sticky）── */}
      <div
        className="sticky top-14 sm:top-[60px] z-20"
        style={{
          background: "var(--white)",
          borderBottom: "1px solid var(--gray-200)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">

          {/* 搜索框 + 筛选按钮（移动端折叠） */}
          <div className="flex items-center gap-2">
            {/* 搜索框 */}
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: "var(--gray-400)" }}
              />
              <input
                type="text"
                placeholder="搜索院校名称、学部..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 sm:py-2 text-base sm:text-sm rounded-lg outline-none transition-all duration-150"
                style={{
                  background: "var(--gray-50)",
                  border: "1px solid var(--gray-200)",
                  color: "var(--gray-900)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--blue)";
                  e.target.style.background = "var(--white)";
                  e.target.style.boxShadow = "0 0 0 3px rgba(0,82,204,0.08)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "var(--gray-200)";
                  e.target.style.background = "var(--gray-50)";
                  e.target.style.boxShadow = "none";
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--gray-400)" }}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* 移动端：筛选展开按钮 */}
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="sm:hidden flex items-center gap-1.5 text-sm px-3 py-2.5 rounded-lg flex-shrink-0 transition-colors min-h-11"
              style={{
                border: "1px solid var(--gray-200)",
                background: filterOpen || (hasFilters && activeFilterCount > (searchQuery ? 1 : 0))
                  ? "var(--blue)"
                  : "var(--white)",
                color: filterOpen || (hasFilters && activeFilterCount > (searchQuery ? 1 : 0))
                  ? "#fff"
                  : "var(--gray-600)",
              }}
            >
              <Filter className="w-4 h-4" />
              筛选
              {activeFilterCount > (searchQuery ? 1 : 0) && (
                <span
                  className="w-4 h-4 text-xs flex items-center justify-center rounded-full"
                  style={{
                    background: filterOpen ? "rgba(255,255,255,0.3)" : "var(--red)",
                    color: "#fff",
                    fontSize: "10px",
                  }}
                >
                  {activeFilterCount - (searchQuery ? 1 : 0)}
                </span>
              )}
            </button>

            {/* 清除按钮 */}
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="hidden sm:flex items-center gap-1 text-xs px-2.5 py-2 rounded-lg flex-shrink-0 transition-colors"
                style={{ color: "var(--red)", border: "1px solid rgba(232,0,45,0.2)", background: "rgba(232,0,45,0.04)" }}
              >
                <X className="w-3 h-3" />
                清除
              </button>
            )}
          </div>

          {/* 桌面端：筛选按钮组（始终展示） */}
          <div className="hidden sm:flex flex-col gap-2 mt-2.5">
            <FilterGroup label="地区" options={regions} value={selectedRegion} setter={setSelectedRegion} />
            <FilterGroup label="类型" options={universityTypes} value={selectedType} setter={setSelectedType} />
            <FilterGroup label="层次" options={tierOptions} value={selectedTier} setter={setSelectedTier} />
          </div>

          {/* 移动端：可折叠筛选面板 */}
          {filterOpen && (
            <div className="sm:hidden flex flex-col gap-3 mt-3 pb-1">
              <FilterGroup label="地区" options={regions} value={selectedRegion} setter={setSelectedRegion} />
              <FilterGroup label="类型" options={universityTypes} value={selectedType} setter={setSelectedType} />
              <FilterGroup label="层次" options={tierOptions} value={selectedTier} setter={setSelectedTier} />
              {hasFilters && (
                <button
                  onClick={() => { clearFilters(); setFilterOpen(false); }}
                  className="self-start flex items-center gap-1 text-xs px-3 py-2 rounded-lg min-h-9"
                  style={{ color: "var(--red)", border: "1px solid rgba(232,0,45,0.2)", background: "rgba(232,0,45,0.04)" }}
                >
                  <X className="w-3 h-3" />
                  清除全部筛选
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── 内容区 ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">

        {/* 结果统计 */}
        <div className="flex items-center justify-between mb-3">
          <div
            className="text-xs"
            style={{ color: "var(--gray-400)", fontFamily: "'IBM Plex Mono', monospace" }}
          >
            显示 {filtered.length} / {universities.length} 所院校
          </div>
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="sm:hidden text-xs flex items-center gap-1"
              style={{ color: "var(--red)" }}
            >
              <X className="w-3 h-3" /> 清除筛选
            </button>
          )}
        </div>

        {/* 院校列表 */}
        <div className="space-y-3 sm:space-y-2">
          {filtered.length === 0 ? (
            <div
              className="text-center py-16 rounded-xl"
              style={{
                border: "1px solid var(--gray-200)",
                background: "var(--white)",
                color: "var(--gray-400)",
              }}
            >
              <Search className="w-8 h-8 mx-auto mb-3 opacity-30" />
              <p className="text-sm">未找到符合条件的院校</p>
              <button
                onClick={clearFilters}
                className="mt-2 text-xs underline"
                style={{ color: "var(--blue)" }}
              >
                清除筛选条件
              </button>
            </div>
          ) : (
            filtered.map((u) => (
              <UniversityCard
                key={u.id}
                university={u}
                expanded={expandedId === u.id}
                onToggle={() => setExpandedId(expandedId === u.id ? null : u.id)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function UniversityCard({ university: u, expanded, onToggle }: { university: University; expanded: boolean; onToggle: () => void }) {
  const tc = tierColors[u.tier] || tierColors["中位校"];
  const typeGroup = getUniversityTypeGroup(u.type);
  const ts = typeStyles[typeGroup] || typeStyles["私立"];
  const latestStat = u.faculties.find(f => f.stats && f.stats.length > 0)?.stats[0];

  return (
    <div
      className="rounded-xl transition-all duration-200"
      style={{
        background: "var(--white)",
        border: `1px solid ${expanded ? "var(--blue)" : "var(--gray-200)"}`,
        boxShadow: expanded ? "0 0 0 3px rgba(0,82,204,0.06)" : "none",
      }}
    >
      {/* 卡片头部 */}
      <div className="flex items-start gap-3 p-3.5 sm:p-4 cursor-pointer" onClick={onToggle}>
        <div
          className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-xs font-semibold"
          style={{ background: ts.bg, color: ts.color, fontFamily: "'IBM Plex Mono', monospace" }}
        >
          {typeGroup}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3
                className="text-base font-semibold leading-tight"
                style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}
              >
                {u.name}
              </h3>
              <div className="flex items-center gap-3 mt-1 flex-wrap">
                <span className="text-xs" style={{ color: "var(--gray-400)" }}>
                  {u.region} · {u.faculties.length} 个学部/学科
                </span>
                {latestStat && latestStat.applicants > 0 && (
                  <span
                    className="text-xs"
                    style={{ color: latestStat.rate === '0.00%' ? 'var(--gray-400)' : 'var(--red)', fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {latestStat.rate === '0.00%'
                      ? `2025年度 合格者0人（${latestStat.applicants}人受験）`
                      : `2025年度合格率 ${latestStat.rate}`}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center justify-between sm:justify-start gap-2 flex-shrink-0">
              <span
                className="text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{ background: tc.bg, color: tc.text, border: `1px solid ${tc.border}` }}
              >
                {u.tier}
              </span>
              {expanded ? (
                <ChevronUp className="w-4 h-4" style={{ color: "var(--gray-400)" }} />
              ) : (
                <ChevronDown className="w-4 h-4" style={{ color: "var(--gray-400)" }} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 展开内容 */}
      {expanded && (
        <div
          className="px-3.5 sm:px-4 pb-4 pt-3"
          style={{ borderTop: "1px solid var(--gray-100)" }}
        >
          <div className="section-number mb-3 text-xs">学部 / 学科 入试详情</div>
          <div className="space-y-2">
            {u.faculties.map((f, idx) => (
              <FacultyCard key={idx} faculty={f} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FacultyCard({ faculty: f }: { faculty: FacultyInfo }) {
  const [showStats, setShowStats] = useState(false);

  const ejuBadges = [
    { label: "日语", val: f.ejuJapanese },
    { label: "数学", val: f.ejuMath },
    { label: "综合", val: f.ejuSocial },
  ].map(({ label, val }) => ({ label, badge: getEjuBadge(val), raw: val })).filter(x => x.raw && x.raw !== "无需提交");

  const hasScore = f.scoreMin !== null || f.scoreMid !== null;
  const hasStats = f.stats && f.stats.some(s => s.applicants > 0);

  return (
    <div
      className="rounded-lg p-3"
      style={{ border: "1px solid var(--gray-100)", background: "var(--gray-50)" }}
    >
      {/* 学部名 + 批次 */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
        <div>
          <span
            className="text-sm font-semibold"
            style={{ color: "var(--blue)", letterSpacing: "-0.01em" }}
          >
            {f.faculty}
          </span>
          {f.dept && (
            <span className="text-xs block sm:inline sm:ml-2 mt-0.5 sm:mt-0" style={{ color: "var(--gray-400)" }}>{f.dept}</span>
          )}
          {f.batch && (
            <span
              className="text-xs inline-flex mt-1 sm:mt-0 sm:ml-2 px-1.5 py-0.5 rounded"
              style={{
                color: "var(--blue)",
                border: "1px solid rgba(0,82,204,0.2)",
                background: "var(--blue-soft)",
              }}
            >
              {f.batch}
            </span>
          )}
        </div>
        {hasStats && (
          <button
            onClick={() => setShowStats(!showStats)}
            className="self-start sm:self-auto flex items-center gap-1 text-xs transition-colors px-2 py-1 rounded-md min-h-8"
            style={{ color: showStats ? "var(--blue)" : "var(--gray-400)" }}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            历年数据
          </button>
        )}
      </div>

      {/* 考试信息网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-1.5 text-xs mb-2">
        <div>
          <span style={{ color: "var(--gray-400)" }}>考试形式：</span>
          <span style={{ color: "var(--gray-700)" }}>{f.examType}</span>
        </div>
        {f.ejuSessions && (
          <div>
            <span style={{ color: "var(--gray-400)" }}>EJU有效场次：</span>
            <span style={{ color: "var(--gray-700)" }}>{f.ejuSessions}</span>
          </div>
        )}
        {f.motivationLetter && f.motivationLetter !== "不需要" && (
          <div>
            <span style={{ color: "var(--gray-400)" }}>志望理由书：</span>
            <span style={{ color: "var(--gray-700)" }}>{f.motivationLetter}</span>
          </div>
        )}
        {f.englishReq && (
          <div className="sm:col-span-3">
            <span style={{ color: "var(--gray-400)" }}>英语成绩：</span>
            <span style={{ color: "var(--gray-700)" }}>{f.englishReq}</span>
          </div>
        )}
      </div>

      {/* EJU科目要求徽章 */}
      {ejuBadges.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {ejuBadges.map(({ label, badge, raw }) => (
            <span
              key={label}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                border: `1px solid ${badge ? badge.color : "var(--gray-200)"}`,
                color: badge ? badge.color : "var(--gray-500)",
                background: "var(--white)",
              }}
            >
              EJU {label}：{badge ? badge.label : raw}
            </span>
          ))}
        </div>
      )}

      {/* 分数线 */}
      {hasScore && (
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3 mb-2">
          {f.scoreMin !== null && (
            <div
              className="flex items-center gap-1 text-xs"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <TrendingDown className="w-3 h-3" style={{ color: "var(--red)" }} />
              <span style={{ color: "var(--gray-400)" }}>最低分</span>
              <span className="font-semibold" style={{ color: "var(--red)" }}>{f.scoreMin}</span>
            </div>
          )}
          {f.scoreMid !== null && (
            <div
              className="flex items-center gap-1 text-xs"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <TrendingUp className="w-3 h-3" style={{ color: "var(--blue)" }} />
              <span style={{ color: "var(--gray-400)" }}>中位分</span>
              <span className="font-semibold" style={{ color: "var(--blue)" }}>{f.scoreMid}</span>
            </div>
          )}
          {f.jpMin !== null && (
            <div
              className="flex items-center gap-1 text-xs"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <span style={{ color: "var(--gray-400)" }}>日语最低</span>
              <span className="font-semibold" style={{ color: "#16A34A" }}>{f.jpMin}</span>
            </div>
          )}
          {f.jpMid !== null && (
            <div
              className="flex items-center gap-1 text-xs"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              <span style={{ color: "var(--gray-400)" }}>日语中位</span>
              <span className="font-semibold" style={{ color: "#16A34A" }}>{f.jpMid}</span>
            </div>
          )}
        </div>
      )}

      {/* 历年合格率展开 */}
      {showStats && hasStats && (
        <div className="mt-2 pt-2" style={{ borderTop: "1px solid var(--gray-200)" }}>
          <div className="text-xs mb-2 section-number">历年合格率（2022-2025年度）</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {f.stats.filter(s => s.applicants > 0).map((s) => (
              <div
                key={s.year}
                className="text-center p-2 rounded-lg"
                style={{ border: "1px solid var(--gray-200)", background: "var(--white)" }}
              >
                <div
                  className="text-xs mb-1"
                  style={{ color: "var(--gray-400)", fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {s.year}年度
                </div>
                <div
                  className="font-semibold text-sm"
                  style={{ color: "var(--blue)", fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {s.rate}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "var(--gray-400)" }}>
                  {s.passed}/{s.applicants}人
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 备注 */}
      {f.notes && (
        <div className="mt-2 text-xs" style={{ color: "var(--red)" }}>※ {f.notes}</div>
      )}
    </div>
  );
}
