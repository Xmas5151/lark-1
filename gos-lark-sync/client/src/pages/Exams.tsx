// 考试指南 — Apple × Notion × Linear 浅色风格
// Tab切换：EJU / JLPT

import { useState } from "react";
import {
  ejuSessions2026,
  ejuSessions2025,
  ejuSubjects,
  ejuDaySchedule,
  ejuFees,
  ejuVenuesJapan,
  jlptLevels,
  // ejuVenuesOverseas intentionally omitted — overseas venues removed per product decision
  jlptSessions2026,
  ejuScoreReference,
} from "@/data/examData";
import { Clock, MapPin, AlertCircle, ChevronDown, ChevronUp, BookOpen } from "lucide-react";

export default function Exams() {
  const [activeTab, setActiveTab] = useState<"eju" | "jlpt">("eju");
  const [expandedSubject, setExpandedSubject] = useState<string | null>("日语");

  return (
    <div className="min-h-screen" style={{ background: "var(--gray-50)" }}>

      {/* ── 浅色页头 ── */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--gray-200)" }}>
        <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "var(--red-soft)" }}
            >
              <BookOpen className="w-5 h-5" style={{ color: "var(--red)" }} />
            </div>
            <div>
              <div className="section-number mb-1">EXAM GUIDE</div>
              <h1 className="font-bold mb-1.5" style={{ fontSize: "1.75rem", letterSpacing: "-0.03em", color: "var(--gray-900)" }}>
                考试指南
              </h1>
              <p className="text-sm" style={{ color: "var(--gray-500)" }}>
                EJU 日本留学考试 · JLPT 日语能力测试 · 2026年度最新日程
              </p>
            </div>
          </div>
        </div>

        {/* Tab 切换 */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex border-b" style={{ borderColor: "var(--gray-200)" }}>
            {[
              { key: "eju", label: "EJU 日本留学考试", sub: "Examination for Japanese University Admission" },
              { key: "jlpt", label: "JLPT 日语能力测试", sub: "Japanese Language Proficiency Test" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as "eju" | "jlpt")}
                className="relative py-4 px-6 text-left transition-colors duration-150"
                style={{
                  color: activeTab === tab.key ? "var(--gray-900)" : "var(--gray-400)",
                  borderBottom: activeTab === tab.key ? "2px solid var(--blue)" : "2px solid transparent",
                  marginBottom: "-1px",
                }}
              >
                <div className="text-sm font-semibold" style={{ letterSpacing: "-0.01em" }}>{tab.label}</div>
                <div className="text-xs mt-0.5 hidden sm:block" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "var(--gray-400)", letterSpacing: "0.03em" }}>
                  {tab.sub}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "eju" ? (
          <EJUContent expandedSubject={expandedSubject} setExpandedSubject={setExpandedSubject} />
        ) : (
          <JLPTContent />
        )}
      </div>
    </div>
  );
}

function EJUContent({
  expandedSubject,
  setExpandedSubject,
}: {
  expandedSubject: string | null;
  setExpandedSubject: (s: string | null) => void;
}) {
  return (
    <div className="space-y-10">
      {/* 概述 */}
      <section>
        <div className="section-number mb-2">OVERVIEW</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          EJU 考试概述
        </h2>
        <div
          className="rounded-xl pl-4 py-3 text-sm leading-relaxed"
          style={{ borderLeft: "3px solid var(--blue)", background: "var(--blue-soft)", color: "var(--gray-700)" }}
        >
          <strong>日本留学考试（EJU）</strong>是由独立行政法人日本学生支援机构（JASSO）主办的考试，
          用于测试希望进入日本大学（本科）等高等教育机构就读的外国留学生的日语能力及基础学科能力。
          每年举办两次（6月、11月），在日本国内及海外多个城市设有考点。
          大多数日本国立大学及主要私立大学在留学生入试中要求提交EJU成绩。
        </div>
      </section>

      {/* 2026年度考试日程 */}
      <section>
        <div className="section-number mb-2">SCHEDULE 2026</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          2026年度考试日程
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ejuSessions2026.map((session) => (
            <div
              key={session.session}
              className="rounded-xl p-5"
              style={{ background: "var(--white)", border: "1px solid var(--gray-200)" }}
            >
              <div
                className="text-base font-semibold mb-3 pb-2"
                style={{ color: "var(--blue)", borderBottom: "1px solid var(--gray-100)", letterSpacing: "-0.01em" }}
              >
                {session.session}
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    { label: "考试日期", value: session.examDate, highlight: true },
                    { label: "报名开始", value: session.applicationStart },
                    { label: "报名截止", value: session.applicationEnd },
                    { label: "准考证寄发", value: session.admitCardDate },
                    { label: "成绩公布", value: session.scoreReleaseDate },
                  ].map((row) => (
                    <tr key={row.label} className="border-b last:border-0" style={{ borderColor: "var(--gray-100)" }}>
                      <td className="py-1.5 pr-3 text-xs w-24" style={{ color: "var(--gray-400)" }}>
                        {row.label}
                      </td>
                      <td
                        className="py-1.5 font-medium"
                        style={{
                          color: row.highlight ? "var(--red)" : "var(--gray-700)",
                          fontFamily: row.highlight ? "'IBM Plex Mono', monospace" : "inherit",
                        }}
                      >
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        {/* 2025年参考 */}
        <div className="mt-4">
          <div className="text-xs mb-2" style={{ color: "var(--gray-400)" }}>参考：2025年度考试日程</div>
          <div className="rounded-xl p-4" style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)" }}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              {ejuSessions2025.map((s) => (
                <div key={s.session}>
                  <div className="font-semibold mb-1" style={{ color: "var(--gray-700)" }}>{s.session}</div>
                  <div style={{ color: "var(--gray-500)" }}>考试：{s.examDate}</div>
                  <div style={{ color: "var(--gray-500)" }}>成绩：{s.scoreReleaseDate}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 考试科目 */}
      <section>
        <div className="section-number mb-2">SUBJECTS</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          考试科目详解
        </h2>
        <div className="space-y-2">
          {ejuSubjects.map((subject) => (
            <div
              key={subject.name}
              className="rounded-xl transition-all duration-200"
              style={{
                background: "var(--white)",
                border: `1px solid ${expandedSubject === subject.name ? "var(--blue)" : "var(--gray-200)"}`,
                boxShadow: expandedSubject === subject.name ? "0 0 0 3px rgba(0,82,204,0.06)" : "none",
              }}
            >
              <button
                className="w-full flex items-center justify-between p-4 text-left"
                onClick={() => setExpandedSubject(expandedSubject === subject.name ? null : subject.name)}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: "var(--blue-soft)", color: "var(--blue)", fontFamily: "'IBM Plex Mono', monospace" }}
                  >
                    {subject.duration}
                    <span className="text-xs font-normal ml-0.5">分</span>
                  </div>
                  <div>
                    <div className="text-base font-semibold" style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
                      {subject.name}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--gray-400)" }}>
                      {subject.nameJa} · {subject.scoreRange}
                    </div>
                  </div>
                </div>
                {expandedSubject === subject.name ? (
                  <ChevronUp className="w-4 h-4 flex-shrink-0" style={{ color: "var(--gray-400)" }} />
                ) : (
                  <ChevronDown className="w-4 h-4 flex-shrink-0" style={{ color: "var(--gray-400)" }} />
                )}
              </button>

              {expandedSubject === subject.name && (
                <div className="px-4 pb-4 pt-3" style={{ borderTop: "1px solid var(--gray-100)" }}>
                  <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--gray-600)" }}>
                    {subject.description}
                  </p>
                  {subject.sections && (
                    <div>
                      <div className="text-xs font-medium mb-2" style={{ color: "var(--gray-400)" }}>考试内容：</div>
                      <div className="space-y-1">
                        {subject.sections.map((s) => (
                          <div key={s} className="flex items-start gap-2 text-sm">
                            <span style={{ color: "var(--blue)" }}>·</span>
                            <span style={{ color: "var(--gray-600)" }}>{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {subject.notes && (
                    <div
                      className="mt-3 flex items-start gap-2 text-xs p-3 rounded-lg"
                      style={{ background: "rgba(232,0,45,0.05)", border: "1px solid rgba(232,0,45,0.12)", color: "var(--gray-600)" }}
                    >
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: "var(--red)" }} />
                      {subject.notes}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 考试当天时间表 */}
      <section>
        <div className="section-number mb-2">DAY SCHEDULE</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          考试当天时间安排
        </h2>
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--gray-200)" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "var(--gray-50)", borderBottom: "1px solid var(--gray-200)" }}>
                <th className="text-left px-4 py-2.5 text-xs font-semibold" style={{ color: "var(--gray-500)", fontFamily: "'IBM Plex Mono', monospace" }}>时间</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold" style={{ color: "var(--gray-500)" }}>事项</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold" style={{ color: "var(--gray-500)" }}>科目</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold hidden sm:table-cell" style={{ color: "var(--gray-500)" }}>时长</th>
              </tr>
            </thead>
            <tbody>
              {ejuDaySchedule.map((row, i) => (
                <tr
                  key={i}
                  className="border-b last:border-0"
                  style={{
                    borderColor: "var(--gray-100)",
                    background: i % 2 === 0 ? "var(--white)" : "var(--gray-50)",
                  }}
                >
                  <td className="px-4 py-2.5 text-sm font-semibold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "var(--red)" }}>
                    {row.time}
                  </td>
                  <td className="px-4 py-2.5 text-sm" style={{ color: "var(--gray-700)" }}>{row.event}</td>
                  <td className="px-4 py-2.5 text-sm" style={{ color: "var(--gray-700)" }}>{row.subject}</td>
                  <td className="px-4 py-2.5 text-xs hidden sm:table-cell" style={{ color: "var(--gray-400)" }}>{row.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 报名费用 */}
      <section>
        <div className="section-number mb-2">FEES</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          报名费用（2026年度）
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              region: "日本国内",
              icon: "🇯🇵",
              items: [
                { label: "报考1科", value: ejuFees.japan.oneSubject },
                { label: "报考2-3科", value: ejuFees.japan.twoOrThreeSubjects },
              ],
            },
          ].map((fee) => (
            <div
              key={fee.region}
              className="rounded-xl p-4"
              style={{ background: "var(--white)", border: "1px solid var(--gray-200)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">{fee.icon}</span>
                <span className="text-sm font-semibold" style={{ color: "var(--gray-900)" }}>{fee.region}</span>
              </div>
              {fee.items.map((item) => (
                <div key={item.label} className="mb-1.5">
                  <div className="text-xs" style={{ color: "var(--gray-400)" }}>{item.label}</div>
                  <div className="text-sm font-semibold" style={{ color: "var(--blue)", fontFamily: "'IBM Plex Mono', monospace" }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 考点 */}
      <section>
        <div className="section-number mb-2">VENUES</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          考试地点
        </h2>
        <div className="rounded-xl p-4" style={{ background: "var(--white)", border: "1px solid var(--gray-200)" }}>
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4" style={{ color: "var(--blue)" }} />
            <span className="text-sm font-semibold" style={{ color: "var(--blue)" }}>日本国内考点</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ejuVenuesJapan.map((v) => (
              <span
                key={v}
                className="text-xs px-2 py-0.5 rounded-full"
                style={{ border: "1px solid var(--gray-200)", color: "var(--gray-600)", background: "var(--gray-50)" }}
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 分数参考线 */}
      <section>
        <div className="section-number mb-2">SCORE REFERENCE</div>
        <h2 className="text-xl font-semibold mb-2" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          主要院校分数参考线
        </h2>
        <div className="flex items-center gap-2 text-xs mb-4" style={{ color: "var(--gray-400)" }}>
          <AlertCircle className="w-3.5 h-3.5" style={{ color: "var(--red)" }} />
          以下数据为非官方参考值，实际录取分数以各校官方公告为准
        </div>
        <div className="rounded-xl overflow-x-auto" style={{ border: "1px solid var(--gray-200)" }}>
          <table className="w-full min-w-[600px]">
            <thead>
              <tr style={{ background: "var(--gray-50)", borderBottom: "1px solid var(--gray-200)" }}>
                {["院校", "学部", "日语", "理科/综合", "数学"].map((h) => (
                  <th
                    key={h}
                    className="text-left px-4 py-2.5 text-xs font-semibold"
                    style={{ color: "var(--gray-500)" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ejuScoreReference.map((row, i) => (
                <tr
                  key={i}
                  className="border-b last:border-0"
                  style={{
                    borderColor: "var(--gray-100)",
                    background: i % 2 === 0 ? "var(--white)" : "var(--gray-50)",
                  }}
                >
                  <td className="px-4 py-2.5 text-sm font-semibold" style={{ color: "var(--blue)" }}>{row.university}</td>
                  <td className="px-4 py-2.5 text-sm" style={{ color: "var(--gray-700)" }}>{row.faculty}</td>
                  <td className="px-4 py-2.5 text-sm font-semibold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "var(--red)" }}>{row.japanese}</td>
                  <td className="px-4 py-2.5 text-sm font-semibold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "var(--red)" }}>{row.science || row.comprehensive || "—"}</td>
                  <td className="px-4 py-2.5 text-sm font-semibold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "var(--red)" }}>{row.math}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function JLPTContent() {
  const [selectedLevel, setSelectedLevel] = useState("N1");
  const level = jlptLevels.find((l) => l.level === selectedLevel)!;

  return (
    <div className="space-y-10">
      {/* 概述 */}
      <section>
        <div className="section-number mb-2">OVERVIEW</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          JLPT 考试概述
        </h2>
        <div
          className="rounded-xl pl-4 py-3 text-sm leading-relaxed"
          style={{ borderLeft: "3px solid var(--red)", background: "var(--red-soft)", color: "var(--gray-700)" }}
        >
          <strong>日本语能力测试（JLPT）</strong>是由日本国际交流基金会和日本国际教育支援协会联合主办的日语水平认定考试，
          分为N1至N5共五个级别，N1为最高级别。每年在全球举办两次（7月、12月）。
          虽然大多数大学留学生入试以EJU日语成绩为主要参考，但JLPT证书也是证明日语能力的重要凭证，
          部分院校将其列为出愿条件之一。
        </div>
      </section>

      {/* 2026年度考试日程 */}
      <section>
        <div className="section-number mb-2">SCHEDULE 2026</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          2026年度考试日程
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jlptSessions2026.map((session) => (
            <div
              key={session.session}
              className="rounded-xl p-5"
              style={{ background: "var(--white)", border: "1px solid var(--gray-200)" }}
            >
              <div
                className="text-base font-semibold mb-3 pb-2"
                style={{ color: "var(--red)", borderBottom: "1px solid var(--gray-100)", letterSpacing: "-0.01em" }}
              >
                {session.session}
              </div>
              <table className="w-full text-sm">
                <tbody>
                  {[
                    { label: "考试日期", value: session.examDate, highlight: true },
                    { label: "报名时间", value: session.applicationPeriod },
                    { label: "成绩公布", value: session.scoreReleaseDate },
                    { label: "开考级别", value: session.levels },
                  ].map((row) => (
                    <tr key={row.label} className="border-b last:border-0" style={{ borderColor: "var(--gray-100)" }}>
                      <td className="py-1.5 pr-3 text-xs w-24" style={{ color: "var(--gray-400)" }}>{row.label}</td>
                      <td
                        className="py-1.5"
                        style={{
                          color: row.highlight ? "var(--blue)" : "var(--gray-700)",
                          fontFamily: row.highlight ? "'IBM Plex Mono', monospace" : "inherit",
                          fontWeight: row.highlight ? 600 : 400,
                        }}
                      >
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {session.note && (
                <div className="mt-3 text-xs" style={{ color: "var(--gray-400)" }}>※ {session.note}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 各级别详情 */}
      <section>
        <div className="section-number mb-2">LEVELS</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          各级别详情
        </h2>

        {/* 级别选择 */}
        <div className="flex gap-1.5 mb-6">
          {jlptLevels.map((l) => (
            <button
              key={l.level}
              onClick={() => setSelectedLevel(l.level)}
              className="px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-150"
              style={{
                background: selectedLevel === l.level ? "var(--blue)" : "var(--white)",
                color: selectedLevel === l.level ? "#fff" : "var(--gray-500)",
                border: `1px solid ${selectedLevel === l.level ? "var(--blue)" : "var(--gray-200)"}`,
              }}
            >
              {l.level}
            </button>
          ))}
        </div>

        {/* 级别详情卡片 */}
        <div className="rounded-xl p-6" style={{ background: "var(--white)", border: "1px solid var(--gray-200)" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-2xl font-bold mb-1" style={{ color: "var(--blue)", letterSpacing: "-0.03em" }}>
                {level.level}
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--gray-600)" }}>
                {level.description}
              </p>
              <div className="space-y-2">
                {[
                  { label: "词汇量", value: level.vocabulary },
                  { label: "汉字数", value: level.kanjiCount },
                  { label: "阅读能力", value: level.readingSpeed },
                  { label: "合格基准", value: level.passScore },
                  { label: "满分", value: level.totalScore },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3 text-sm">
                    <span className="w-20 flex-shrink-0 text-xs" style={{ color: "var(--gray-400)" }}>{item.label}</span>
                    <span style={{ color: "var(--gray-700)" }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold mb-3" style={{ color: "var(--gray-400)" }}>考试科目与分值</div>
              <div className="space-y-2 mb-4">
                {level.sections.map((s) => (
                  <div
                    key={s.name}
                    className="flex items-center justify-between p-2.5 rounded-lg"
                    style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}
                  >
                    <span className="text-sm" style={{ color: "var(--gray-700)" }}>{s.name}</span>
                    <span className="text-sm font-semibold" style={{ fontFamily: "'IBM Plex Mono', monospace", color: "var(--blue)" }}>
                      {s.score}
                    </span>
                  </div>
                ))}
              </div>
              <div
                className="rounded-lg pl-3 py-2 text-xs leading-relaxed"
                style={{ borderLeft: "2px solid var(--red)", background: "var(--red-soft)", color: "var(--gray-600)" }}
              >
                <strong>大学入学参考：</strong>{level.universityRequirement}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EJU vs JLPT 对比 */}
      <section>
        <div className="section-number mb-2">COMPARISON</div>
        <h2 className="text-xl font-semibold mb-4" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          EJU 与 JLPT 的关系
        </h2>
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--gray-200)" }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "var(--gray-50)", borderBottom: "1px solid var(--gray-200)" }}>
                <th className="text-left px-4 py-2.5 text-xs font-semibold" style={{ color: "var(--gray-400)" }}>对比项</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold" style={{ color: "var(--blue)" }}>EJU 日本留学考试</th>
                <th className="text-left px-4 py-2.5 text-xs font-semibold" style={{ color: "var(--red)" }}>JLPT 日语能力测试</th>
              </tr>
            </thead>
            <tbody>
              {[
                { item: "主办方", eju: "JASSO（日本学生支援机构）", jlpt: "日本国际交流基金会·日本国际教育支援协会" },
                { item: "考试目的", eju: "大学（学部）入学审查专用", jlpt: "日语水平认定（通用）" },
                { item: "年度场次", eju: "2回（6月·11月）", jlpt: "2回（7月·12月）" },
                { item: "成绩有效期", eju: "通常2年内有效", jlpt: "永久有效" },
                { item: "大学入试用途", eju: "大多数院校的主要参考依据", jlpt: "部分院校作为出愿条件" },
                { item: "科目", eju: "日语+理科/综合+数学（选择）", jlpt: "语言知识+阅读+听力" },
              ].map((row, i) => (
                <tr
                  key={row.item}
                  className="border-b last:border-0"
                  style={{
                    borderColor: "var(--gray-100)",
                    background: i % 2 === 0 ? "var(--white)" : "var(--gray-50)",
                  }}
                >
                  <td className="px-4 py-2.5 text-xs font-semibold" style={{ color: "var(--gray-400)" }}>{row.item}</td>
                  <td className="px-4 py-2.5" style={{ color: "var(--gray-700)" }}>{row.eju}</td>
                  <td className="px-4 py-2.5" style={{ color: "var(--gray-700)" }}>{row.jlpt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
