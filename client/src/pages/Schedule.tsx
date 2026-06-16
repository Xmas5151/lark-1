// 出愿时间表 — Apple × Notion × Linear 浅色风格
// 数据来源：2026年度学部文科学校升学信息一览（183个大学/批次）

import { useState, useMemo } from "react";
import type { AdmissionEvent } from "@/data/admissionSchedule";
import { useAdmissionScheduleData } from "@/hooks/useLarkData";
import { Calendar, X, AlertCircle, ChevronDown, ChevronUp, Search, ExternalLink, FileText, Clock, Filter } from "lucide-react";

/** 计算距出愿截止日期还有多少天，负数表示已过期 */
function calcDaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(dateStr);
  deadline.setHours(0, 0, 0, 0);
  return Math.round((deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

/** 根据剩余天数返回对应的样式配置 */
function getDaysLeftStyle(days: number): { bg: string; color: string; border: string; label: string } {
  if (days < 0)  return { bg: "var(--gray-100)",          color: "var(--gray-400)",  border: "var(--gray-200)",           label: "已截止" };
  if (days === 0) return { bg: "rgba(232,0,45,0.1)",       color: "var(--red)",       border: "rgba(232,0,45,0.3)",        label: "今日截止" };
  if (days <= 7)  return { bg: "rgba(232,0,45,0.08)",      color: "var(--red)",       border: "rgba(232,0,45,0.2)",        label: `还剩 ${days} 天` };
  if (days <= 30) return { bg: "rgba(245,158,11,0.1)",     color: "#D97706",          border: "rgba(245,158,11,0.25)",     label: `还剩 ${days} 天` };
  return           { bg: "var(--blue-soft)",              color: "var(--blue)",      border: "rgba(0,82,204,0.2)",        label: `还剩 ${days} 天` };
}

const tierColor: Record<string, { bg: string; text: string; border: string }> = {
  顶尖:   { bg: "var(--red-soft)",  text: "var(--red)",  border: "rgba(232,0,45,0.2)" },
  高等级: { bg: "var(--blue-soft)", text: "var(--blue)", border: "rgba(0,82,204,0.2)" },
  中位校: { bg: "#F0FDF4",          text: "#16A34A",     border: "rgba(22,163,74,0.2)" },
  保底校: { bg: "var(--gray-100)",  text: "var(--gray-500)", border: "var(--gray-300)" },
};

const typeStyles: Record<string, { bg: string; color: string }> = {
  国立: { bg: "var(--blue)",      color: "#fff" },
  公立: { bg: "var(--blue-soft)", color: "var(--blue)" },
  私立: { bg: "var(--gray-100)",  color: "var(--gray-500)" },
};

/** 将 YYYY-MM-DD 格式化为 YYYY/MM/DD */
function fmtDate(dateStr: string | undefined | null): string {
  if (!dateStr) return "—";
  const m = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return dateStr;
  return `${m[1]}/${m[2]}/${m[3]}`;
}

/** 从日期数组中取最早～最晚，精简格式，相同则只显示一次 */
function dateRange(dates: (string | undefined | null)[]): string {
  const valid = dates.filter(Boolean).sort() as string[];
  if (!valid.length) return "—";
  const first = fmtDate(valid[0]);
  const last = fmtDate(valid[valid.length - 1]);
  return first === last ? first : `${first}～${last}`;
}

export default function Schedule() {
  const [selectedType, setSelectedType] = useState("全部");
  const [selectedRegion, setSelectedRegion] = useState("全部");
  const [selectedTier, setSelectedTier] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const { admissionEvents } = useAdmissionScheduleData();

  const regions = ["全部", "北海道", "东北", "关东", "中部", "关西", "中国", "四国", "九州"];
  const types = ["全部", "国立", "公立", "私立"];
  const tiers = ["全部", "顶尖", "高等级", "中位校", "保底校"];

  const filtered = useMemo(() => {
    return admissionEvents
      .filter((e) => {
        const matchType = selectedType === "全部" || e.type === selectedType;
        const matchRegion = selectedRegion === "全部" || e.region === selectedRegion;
        const matchTier = selectedTier === "全部" || e.tier === selectedTier;
        const q = searchQuery.toLowerCase();
        const matchSearch = !q || e.university.toLowerCase().includes(q) || e.universityBase.toLowerCase().includes(q);
        return matchType && matchRegion && matchTier && matchSearch;
      })
      .sort((a, b) => {
        const da = a.applicationEndOnline || a.applicationEndDoc || "9999-99-99";
        const db = b.applicationEndOnline || b.applicationEndDoc || "9999-99-99";
        return da.localeCompare(db);
      });
  }, [admissionEvents, selectedType, selectedRegion, selectedTier, searchQuery]);

  const hasFilters = selectedType !== "全部" || selectedRegion !== "全部" || selectedTier !== "全部" || searchQuery;

  const clearFilters = () => {
    setSelectedType("全部");
    setSelectedRegion("全部");
    setSelectedTier("全部");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--gray-50)" }}>

      {/* ── 浅色页头 ── */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--gray-200)" }}>
        <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "var(--blue-soft)" }}
            >
              <Calendar className="w-5 h-5" style={{ color: "var(--blue)" }} />
            </div>
            <div>
              <div className="section-number mb-1">ADMISSION SCHEDULE</div>
              <h1 className="font-bold mb-1.5" style={{ fontSize: "1.75rem", letterSpacing: "-0.03em", color: "var(--gray-900)" }}>
                出愿时间表
              </h1>
              <p className="text-sm" style={{ color: "var(--gray-500)" }}>
                收录 {admissionEvents.length} 个大学/批次 · 早稻田大学、明治大学已替换为 2027 年度最新数据
              </p>
              <div
                className="mt-3 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg"
                style={{ background: "rgba(232,0,45,0.06)", border: "1px solid rgba(232,0,45,0.15)", color: "var(--red)" }}
              >
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                已导入 2026 年度文科数据；其中早稻田大学、明治大学已使用 2027 年度文科/理科最新数据替换旧年度数据
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">

        {/* ── 顶部筛选栏 ── 桌面横排 / 移动端可折叠 ── */}
        {/* 移动端：搜索框 + 筛选按鈕（展开/收起） */}
        <div className="sm:hidden mb-3 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "var(--gray-400)" }} />
            <input
              type="text"
              placeholder="搜索院校名称..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl outline-none"
              style={{ background: "var(--white)", border: "1px solid var(--gray-200)", color: "var(--gray-900)" }}
            />
          </div>
          <button
            onClick={() => setFilterOpen(v => !v)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold flex-shrink-0"
            style={{
              background: hasFilters ? "var(--blue)" : "var(--white)",
              color: hasFilters ? "#fff" : "var(--gray-600)",
              border: `1px solid ${hasFilters ? "var(--blue)" : "var(--gray-200)"}`,
            }}
          >
            <Filter className="w-4 h-4" />
            筛选{hasFilters ? ` (${[selectedRegion !== "全部" ? selectedRegion : "", selectedType !== "全部" ? selectedType : "", selectedTier !== "全部" ? selectedTier : ""].filter(Boolean).length})` : ""}
          </button>
        </div>

        {/* 移动端筛选展开面板 */}
        {filterOpen && (
          <div
            className="sm:hidden rounded-xl px-4 py-3 mb-3"
            style={{ background: "var(--white)", border: "1px solid var(--gray-200)" }}
          >
            {[
              { label: "地区", options: regions, value: selectedRegion, setter: setSelectedRegion },
              { label: "类型", options: types, value: selectedType, setter: setSelectedType },
              { label: "层次", options: tiers, value: selectedTier, setter: setSelectedTier },
            ].map(({ label, options, value, setter }) => (
              <div key={label} className="mb-3 last:mb-0">
                <div className="text-xs font-semibold mb-1.5" style={{ color: "var(--gray-400)" }}>{label}</div>
                <div className="flex flex-wrap gap-1.5">
                  {options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setter(opt)}
                      className="text-sm px-3 py-1.5 rounded-lg transition-all"
                      style={{
                        background: value === opt ? "var(--blue)" : "var(--gray-50)",
                        color: value === opt ? "#fff" : "var(--gray-600)",
                        border: `1px solid ${value === opt ? "var(--blue)" : "var(--gray-200)"}`,
                        fontWeight: value === opt ? 600 : 400,
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {hasFilters && (
              <button
                onClick={() => { clearFilters(); setFilterOpen(false); }}
                className="mt-1 flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg"
                style={{ color: "var(--red)", border: "1px solid rgba(232,0,45,0.2)", background: "rgba(232,0,45,0.04)" }}
              >
                <X className="w-3.5 h-3.5" /> 清除全部筛选
              </button>
            )}
          </div>
        )}

        {/* 桌面端筛选栏 */}
        <div
          className="hidden sm:flex rounded-xl px-4 py-3 mb-4 flex-wrap items-center gap-x-5 gap-y-3"
          style={{ background: "var(--white)", border: "1px solid var(--gray-200)" }}
        >
          {/* 搜索框 */}
          <div className="relative" style={{ minWidth: 180 }}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: "var(--gray-400)" }} />
            <input
              type="text"
              placeholder="搜索院校名称..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg outline-none transition-all"
              style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)", color: "var(--gray-900)" }}
              onFocus={(e) => { e.target.style.borderColor = "var(--blue)"; e.target.style.boxShadow = "0 0 0 3px rgba(0,82,204,0.08)"; }}
              onBlur={(e) => { e.target.style.borderColor = "var(--gray-200)"; e.target.style.boxShadow = "none"; }}
            />
          </div>

          {/* 分隔线 */}
          <div className="h-5 w-px" style={{ background: "var(--gray-200)" }} />

          {/* 筛选组 */}
          {[
            { label: "地区", options: regions, value: selectedRegion, setter: setSelectedRegion },
            { label: "类型", options: types, value: selectedType, setter: setSelectedType },
            { label: "层次", options: tiers, value: selectedTier, setter: setSelectedTier },
          ].map(({ label, options, value, setter }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="text-xs font-semibold flex-shrink-0" style={{ color: "var(--gray-400)", letterSpacing: "0.04em" }}>{label}</span>
              <div className="flex gap-1">
                {options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setter(opt)}
                    className="text-xs px-2.5 py-1 rounded-lg transition-all duration-150"
                    style={{
                      background: value === opt ? "var(--blue)" : "transparent",
                      color: value === opt ? "#fff" : "var(--gray-500)",
                      border: `1px solid ${value === opt ? "var(--blue)" : "var(--gray-200)"}`,
                      fontWeight: value === opt ? 600 : 400,
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* 清除按鈕 */}
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="ml-auto flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg transition-all"
              style={{ color: "var(--red)", border: "1px solid rgba(232,0,45,0.2)", background: "rgba(232,0,45,0.04)" }}
            >
              <X className="w-3 h-3" /> 清除筛选
            </button>
          )}
        </div>

        {/* 结果统计 */}
        <div className="flex items-center mb-3">
          <div className="text-xs" style={{ color: "var(--gray-400)", fontFamily: "'IBM Plex Mono', monospace" }}>
            显示 {filtered.length} / {admissionEvents.length} 个大学/批次
          </div>
        </div>

        {/* ── 移动端卡片列表 ── */}
        <div className="sm:hidden space-y-2 mb-4">
          {filtered.map((e) => {
            const tc = tierColor[e.tier] || tierColor["中位校"];
            const ts = typeStyles[e.type] || typeStyles["私立"];
            const deadline = e.applicationEndOnline || e.applicationEndDoc || "";
            const daysLeft = deadline ? calcDaysLeft(deadline) : null;
            const daysStyle = daysLeft !== null ? getDaysLeftStyle(daysLeft) : null;
            const isExpanded = expandedId === e.id;
            const examRange = dateRange(e.faculties.map(f => f.examDate));
            const interviewRange = dateRange(e.faculties.map(f => f.interviewDate));
            const resultRange = dateRange(e.faculties.map(f => f.resultDate));

            return (
              <div
                key={e.id}
                className="rounded-xl overflow-hidden"
                style={{ background: "var(--white)", border: `1px solid ${isExpanded ? "var(--blue)" : "var(--gray-200)"}` }}
              >
                {/* 卡片主体 */}
                <div
                  className="px-4 py-3 cursor-pointer"
                  onClick={() => setExpandedId(isExpanded ? null : e.id)}
                >
                  {/* 第一行：院校名 + 层次 + 类型 + 箭头 */}
                  <div className="flex items-start gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm leading-snug" style={{ color: "var(--blue)" }}>
                        {e.university}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className="text-xs px-1.5 py-0.5 rounded font-semibold" style={{ background: ts.bg, color: ts.color, fontSize: "11px" }}>{e.type}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold" style={{ background: tc.bg, color: tc.text, border: `1px solid ${tc.border}`, fontSize: "11px" }}>{e.tier}</span>
                      {isExpanded
                        ? <ChevronUp className="w-4 h-4" style={{ color: "var(--blue)" }} />
                        : <ChevronDown className="w-4 h-4" style={{ color: "var(--gray-400)" }} />}
                    </div>
                  </div>

                  {/* 第二行：关键日期信息 */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                    <div>
                      <span style={{ color: "var(--gray-400)" }}>出愿截止 </span>
                      <span className="font-semibold" style={{ color: "var(--red)", fontFamily: "'IBM Plex Mono', monospace" }}>
                        {fmtDate(e.applicationEndOnline) !== "—" ? fmtDate(e.applicationEndOnline) : "—"}
                      </span>
                    </div>
                    <div>
                      <span style={{ color: "var(--gray-400)" }}>合格 </span>
                      <span className="font-semibold" style={{ color: resultRange === "—" ? "var(--gray-300)" : "#16A34A", fontFamily: "'IBM Plex Mono', monospace" }}>
                        {resultRange}
                      </span>
                    </div>
                    {examRange !== "—" && (
                      <div>
                        <span style={{ color: "var(--gray-400)" }}>笔试 </span>
                        <span style={{ color: "var(--gray-600)", fontFamily: "'IBM Plex Mono', monospace" }}>{examRange}</span>
                      </div>
                    )}
                    {interviewRange !== "—" && (
                      <div>
                        <span style={{ color: "var(--gray-400)" }}>面试 </span>
                        <span style={{ color: "var(--gray-600)", fontFamily: "'IBM Plex Mono', monospace" }}>{interviewRange}</span>
                      </div>
                    )}
                  </div>

                  {/* 第三行：倒计时 + 募集要项 */}
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      {daysStyle ? (
                        <span
                          className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md font-semibold"
                          style={{ background: daysStyle.bg, color: daysStyle.color, border: `1px solid ${daysStyle.border}` }}
                        >
                          <Clock className="w-3 h-3" />{daysStyle.label}
                        </span>
                      ) : <span style={{ color: "var(--gray-300)", fontSize: "12px" }}>—</span>}
                    </div>
                    {e.recruitmentUrl && (
                      <a
                        href={e.recruitmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(ev) => ev.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg font-semibold"
                        style={{ background: "var(--blue-soft)", color: "var(--blue)", border: "1px solid rgba(0,82,204,0.2)", textDecoration: "none" }}
                      >
                        <FileText className="w-3 h-3" />
                        {e.recruitmentYear ?? "要项"}
                        <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                      </a>
                    )}
                  </div>
                </div>

                {/* 展开：学部详情 */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-2" style={{ borderTop: "1px solid var(--gray-100)", background: "rgba(0,82,204,0.02)" }}>
                    <div className="section-number text-xs mb-2">学部考试日程</div>
                    <div className="space-y-2">
                      {e.faculties.slice(0, 20).map((f, fi) => (
                        <div key={fi} className="text-xs py-1.5 border-b last:border-b-0" style={{ borderColor: "var(--gray-100)" }}>
                          <div className="font-semibold mb-1" style={{ color: "var(--gray-700)" }}>
                            {f.faculty}{f.dept ? `・${f.dept}` : ""}
                          </div>
                          <div className="flex flex-wrap gap-x-3 gap-y-0.5">
                            {f.examDate && <span style={{ color: "var(--gray-500)", fontFamily: "'IBM Plex Mono', monospace" }}><span style={{ color: "var(--gray-400)" }}>笔试 </span>{f.examDate}</span>}
                            {f.interviewDate && <span style={{ color: "var(--gray-500)", fontFamily: "'IBM Plex Mono', monospace" }}><span style={{ color: "var(--gray-400)" }}>面试 </span>{f.interviewDate}</span>}
                            {f.resultDate && <span style={{ color: "#16A34A", fontFamily: "'IBM Plex Mono', monospace" }}><span style={{ color: "var(--gray-400)" }}>合格 </span>{f.resultDate}</span>}
                          </div>
                        </div>
                      ))}
                      {e.faculties.length > 20 && (
                        <div className="text-xs pt-1" style={{ color: "var(--gray-400)" }}>共 {e.faculties.length} 个学部/学科，请查阅官方募集要项</div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── 桌面端双行卡片式列表 ── */}
        <div
          className="rounded-xl overflow-hidden"
          style={{ border: "1px solid var(--gray-200)", background: "var(--white)" }}
        >
          {/* 表头 */}
          <div
            className="grid text-xs font-semibold px-4 py-2.5"
            style={{
              gridTemplateColumns: "32px minmax(140px,2fr) 60px 64px 100px 100px 100px 100px 100px 90px 80px",
              background: "var(--gray-50)",
              borderBottom: "1px solid var(--gray-200)",
              color: "var(--gray-500)",
            }}
          >
            <div />
            <div>院校名称</div>
            <div>类型</div>
            <div>层次</div>
            <div>出愿开始</div>
            <div>出愿截止</div>
            <div>笔试</div>
            <div>面试</div>
            <div style={{ color: "#16A34A" }}>合格</div>
            <div>倒计时</div>
            <div>募集要项</div>
          </div>

          {/* 数据行 */}
          {filtered.map((e, idx) => {
            const tc = tierColor[e.tier] || tierColor["中位校"];
            const ts = typeStyles[e.type] || typeStyles["私立"];
            const deadline = e.applicationEndOnline || e.applicationEndDoc || "";
            const daysLeft = deadline ? calcDaysLeft(deadline) : null;
            const daysStyle = daysLeft !== null ? getDaysLeftStyle(daysLeft) : null;
            const isExpanded = expandedId === e.id;

            const examRange = dateRange(e.faculties.map(f => f.examDate));
            const interviewRange = dateRange(e.faculties.map(f => f.interviewDate));
            const resultRange = dateRange(e.faculties.map(f => f.resultDate));

            return (
              <div
                key={e.id}
                className="border-b last:border-b-0"
                style={{ borderColor: "var(--gray-100)" }}
              >
                {/* 主行（可点击展开） */}
                <div
                  className="grid items-center px-4 cursor-pointer transition-colors duration-100"
                  style={{
                    gridTemplateColumns: "32px minmax(140px,2fr) 60px 64px 100px 100px 100px 100px 100px 90px 80px",
                    background: isExpanded ? "rgba(0,82,204,0.03)" : (idx % 2 === 0 ? "var(--white)" : "var(--gray-50)"),
                    minHeight: 44,
                  }}
                  onClick={() => setExpandedId(isExpanded ? null : e.id)}
                >
                  {/* 展开箭头 */}
                  <div className="flex items-center justify-center">
                    {isExpanded
                      ? <ChevronUp className="w-4 h-4 flex-shrink-0" style={{ color: "var(--blue)" }} />
                      : <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: "var(--gray-400)" }} />}
                  </div>

                  {/* 院校名称 */}
                  <div className="flex items-center gap-1.5 py-2 pr-2">
                    <span className="text-xs font-semibold leading-tight" style={{ color: "var(--blue)" }}>
                      {e.university}
                    </span>
                  </div>

                  {/* 类型 */}
                  <div className="py-2">
                    <span
                      className="inline-flex items-center justify-center text-xs px-1.5 py-0.5 rounded font-semibold"
                      style={{ background: ts.bg, color: ts.color, fontSize: "10px" }}
                    >
                      {e.type}
                    </span>
                  </div>

                  {/* 层次 */}
                  <div className="py-2">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                      style={{ background: tc.bg, color: tc.text, border: `1px solid ${tc.border}`, fontSize: "10px" }}
                    >
                      {e.tier}
                    </span>
                  </div>

                  {/* 出愿开始 */}
                  <div className="py-2 text-xs" style={{ color: "#16A34A", fontFamily: "'IBM Plex Mono', monospace" }}>
                    {fmtDate(e.applicationStartOnline) !== "—" ? fmtDate(e.applicationStartOnline) : <span style={{ color: "var(--gray-300)" }}>—</span>}
                  </div>

                  {/* 出愿截止 */}
                  <div className="py-2 text-xs font-semibold" style={{ color: "var(--red)", fontFamily: "'IBM Plex Mono', monospace" }}>
                    {fmtDate(e.applicationEndOnline) !== "—" ? fmtDate(e.applicationEndOnline) : <span style={{ color: "var(--gray-300)", fontWeight: 400 }}>—</span>}
                  </div>

                  {/* 笔试 */}
                  <div className="py-2 text-xs" style={{ color: examRange === "—" ? "var(--gray-300)" : "var(--gray-600)", fontFamily: "'IBM Plex Mono', monospace" }}>
                    {examRange}
                  </div>

                  {/* 面试 */}
                  <div className="py-2 text-xs" style={{ color: interviewRange === "—" ? "var(--gray-300)" : "var(--gray-600)", fontFamily: "'IBM Plex Mono', monospace" }}>
                    {interviewRange}
                  </div>

                  {/* 合格 */}
                  <div className="py-2 text-xs font-semibold" style={{ color: resultRange === "—" ? "var(--gray-300)" : "#16A34A", fontFamily: "'IBM Plex Mono', monospace", fontWeight: resultRange === "—" ? 400 : 600 }}>
                    {resultRange}
                  </div>

                  {/* 倒计时 */}
                  <div className="py-2">
                    {daysStyle ? (
                      <span
                        className="inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-md font-semibold whitespace-nowrap"
                        style={{
                          background: daysStyle.bg,
                          color: daysStyle.color,
                          border: `1px solid ${daysStyle.border}`,
                          fontFamily: "'IBM Plex Mono', monospace",
                          fontSize: "10px",
                        }}
                      >
                        <Clock className="w-2.5 h-2.5" />
                        {daysStyle.label}
                      </span>
                    ) : (
                      <span style={{ color: "var(--gray-300)" }}>—</span>
                    )}
                  </div>

                  {/* 募集要项 */}
                  <div className="py-2">
                    {e.recruitmentUrl ? (
                      <a
                        href={e.recruitmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(ev) => ev.stopPropagation()}
                        className="inline-flex items-center gap-0.5 text-xs px-1.5 py-0.5 rounded font-semibold"
                        style={{
                          background: "var(--blue-soft)",
                          color: "var(--blue)",
                          border: "1px solid rgba(0,82,204,0.2)",
                          textDecoration: "none",
                          fontSize: "10px",
                        }}
                      >
                        <FileText className="w-2.5 h-2.5" />
                        {e.recruitmentYear ?? "要项"}
                        <ExternalLink className="w-2 h-2 opacity-60" />
                      </a>
                    ) : (
                      <span style={{ color: "var(--gray-300)", fontSize: "10px" }}>—</span>
                    )}
                  </div>

                </div>

                {/* 展开：学部考试日期 */}
                {isExpanded && (
                  <div className="px-4 pb-3 pt-2" style={{ borderTop: "1px solid var(--gray-100)", background: "rgba(0,82,204,0.02)" }}>
                    {e.recruitmentUrl && (
                      <div className="flex items-center gap-2 mb-3 p-2 rounded-lg" style={{ background: "var(--blue-soft)", border: "1px solid rgba(0,82,204,0.15)" }}>
                        <FileText className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--blue)" }} />
                        <span className="text-xs font-semibold" style={{ color: "var(--blue)" }}>
                          {e.recruitmentYear ?? "募集要项"}
                        </span>
                        <a
                          href={e.recruitmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg transition-all"
                          style={{ background: "var(--blue)", color: "#fff", textDecoration: "none" }}
                        >
                          查看 PDF / 官网
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                    <div className="section-number text-xs mb-2">学部考试日程</div>
                    <div className="space-y-1.5">
                      {e.faculties.slice(0, 20).map((f, fi) => (
                        <div
                          key={fi}
                          className="flex flex-wrap items-start gap-x-4 gap-y-0.5 text-xs py-1.5 border-b last:border-b-0"
                          style={{ borderColor: "var(--gray-100)" }}
                        >
                          <div className="min-w-[140px]" style={{ color: "var(--gray-700)" }}>
                            {f.faculty}{f.dept ? `・${f.dept}` : ""}
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-0.5">
                            {f.examDate && (
                              <span style={{ color: "var(--gray-500)", fontFamily: "'IBM Plex Mono', monospace" }}>
                                <span style={{ color: "var(--gray-400)" }}>笔试 </span>{f.examDate}
                              </span>
                            )}
                            {f.interviewDate && (
                              <span style={{ color: "var(--gray-500)", fontFamily: "'IBM Plex Mono', monospace" }}>
                                <span style={{ color: "var(--gray-400)" }}>面试 </span>{f.interviewDate}
                              </span>
                            )}
                            {f.resultDate && (
                              <span style={{ color: "#16A34A", fontFamily: "'IBM Plex Mono', monospace" }}>
                                <span style={{ color: "var(--gray-400)" }}>合格 </span>{f.resultDate}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                      {e.faculties.length > 20 && (
                        <div className="text-xs pt-1" style={{ color: "var(--gray-400)" }}>
                          ... 共 {e.faculties.length} 个学部/学科，请查阅官方募集要项
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
