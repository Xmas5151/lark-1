// 首页 — Apple × Notion × Linear (浅色版)
// Hero：樱花京都大学背景图 + 白色渐变遮罩 + Linear 精细排版
// 内容区：Notion 白色极简 + Apple 圆角卡片 + Linear 细节

import { Link } from "wouter";
import {
  ArrowRight, Search, BookOpen, Calendar,
  GraduationCap, Clock, FileText, ChevronRight,
  Sparkles,
} from "lucide-react";
import { universities } from "@/data/universities";
import { admissionEvents } from "@/data/admissionSchedule";

const HERO_BG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663652863373/8jrbaxAQHAcQLf2jcBcAdg/hero-bg-eFaQbbuv8EzVSRNMfWSJrM.webp";

const stats = [
  { value: universities.length,                                        unit: "所", label: "收录院校",       color: "var(--red)" },
  { value: universities.reduce((a, u) => a + u.faculties.length, 0),  unit: "个", label: "留学生入试学部",  color: "var(--blue)" },
  { value: admissionEvents.length,                                     unit: "条", label: "最新出愿日程",   color: "var(--red)" },
  { value: 2,                                                          unit: "回", label: "EJU年度场次",    color: "var(--blue)" },
];

const features = [
  {
    icon: Search,
    iconBg: "rgba(0,82,204,0.08)",
    iconColor: "var(--blue)",
    tag: "UNIVERSITIES",
    tagBg: "rgba(0,82,204,0.08)",
    tagColor: "var(--blue)",
    title: "院校库搜索",
    desc: "收录日本主要大学留学生入试信息，支持按地区、类型、难度等多维度筛选，快速定位目标院校与学部。",
    href: "/universities",
    cta: "搜索院校库",
    ctaColor: "var(--blue)",
  },
  {
    icon: BookOpen,
    iconBg: "rgba(232,0,45,0.08)",
    iconColor: "var(--red)",
    tag: "EXAMS",
    tagBg: "rgba(232,0,45,0.08)",
    tagColor: "var(--red)",
    title: "EJU / JLPT 考试指南",
    desc: "详解日本留学考试各科目内容、考试日程、报名流程及分数参考线，涵盖JLPT各级别要求。",
    href: "/exams",
    cta: "查看指南",
    ctaColor: "var(--red)",
  },
  {
    icon: Calendar,
    iconBg: "rgba(0,82,204,0.08)",
    iconColor: "var(--blue)",
    tag: "SCHEDULE",
    tagBg: "rgba(0,82,204,0.08)",
    tagColor: "var(--blue)",
    title: "出愿时间表",
    desc: "汇总各院校最新出愿时间、考试日期、合格发表等关键节点，帮助规划备考与申请日程。",
    href: "/schedule",
    cta: "查看日程",
    ctaColor: "var(--blue)",
  },
];

const quickLinks = [
  { label: "东京大学 工学部",         href: "/universities", tag: "S级",    color: "var(--red)" },
  { label: "早稻田大学 政治经济学部",  href: "/universities", tag: "A+级",   color: "var(--blue)" },
  { label: "京都大学 文学部",         href: "/universities", tag: "S级",    color: "var(--red)" },
  { label: "大阪大学 工学部",         href: "/universities", tag: "A+级",   color: "var(--blue)" },
  { label: "EJU 2026年第1回",        href: "/exams",        tag: "6月21日", color: "var(--blue)" },
  { label: "JLPT 2026年第1回",       href: "/exams",        tag: "7月5日",  color: "var(--blue)" },
];

const timeline = [
  { time: "2026年2月16日", event: "EJU第1回报名开始",  dot: "var(--red)" },
  { time: "2026年3月12日", event: "EJU第1回报名截止",  dot: "var(--red)" },
  { time: "2026年6月21日", event: "EJU第1回考试",      dot: "var(--blue)" },
  { time: "2026年7月5日",  event: "JLPT第1回考试",     dot: "var(--blue)" },
  { time: "2026年7月28日", event: "EJU第1回成绩公布",  dot: "var(--gray-300)" },
  { time: "2026年11月8日", event: "EJU第2回考试",      dot: "var(--blue)" },
];

const services = [
  {
    title: "志望理由书修改",
    desc: "专业导师逐句批改，帮助你写出打动招生官的志望理由书。",
    href: "/writing-service",
    badge: "AI + 人工",
    badgeBg: "var(--blue-soft)",
    badgeColor: "var(--blue)",
  },
  {
    title: "面试辅导",
    desc: "模拟日本大学面试场景，针对性训练表达逻辑与日语应答能力。",
    href: "/interview-service",
    badge: "1 对 1",
    badgeBg: "var(--red-soft)",
    badgeColor: "var(--red)",
  },
  {
    title: "出愿准备清单",
    desc: "逐项核查出愿材料，确保申请流程无遗漏、无失误。",
    href: "/checklist",
    badge: "自助工具",
    badgeBg: "#F0FDF4",
    badgeColor: "#16A34A",
  },
];

export default function Home() {
  return (
    <div>

      {/* ═══════════════════════════════════════════
          HERO — 樱花背景图 + 浅色遮罩 + Linear 排版
      ═══════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{
          minHeight: "92vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        {/* 背景图 */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />

        {/* 白色渐变遮罩：从左下向右上，左侧浓右侧淡 */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 35%, rgba(255,255,255,0.55) 60%, rgba(255,255,255,0.15) 100%)",
          }}
        />

        {/* 底部向上渐变，确保统计卡片区域清晰 */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: "220px",
            background: "linear-gradient(to top, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* Linear 精细顶部彩色线 */}
        <div className="linear-top-line absolute top-0 left-0 right-0" />

        {/* 内容 */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
          <div className="max-w-2xl slide-up">

            {/* 顶部徽章 — Linear 风格细边框胶囊 */}
            <div className="flex items-center gap-2 mb-7">
              <span className="hero-badge">
                <Sparkles className="w-3 h-3" style={{ color: "var(--red)" }} />
                JAPAN UNDERGRADUATE ADMISSION GUIDE
              </span>
            </div>

            {/* 主标题 */}
            <h1
              className="font-bold leading-[1.06] mb-5"
              style={{
                fontSize: "clamp(2.8rem, 6.5vw, 5rem)",
                letterSpacing: "-0.04em",
                fontFamily: "'Inter','Noto Sans SC',sans-serif",
                color: "var(--gray-900)",
              }}
            >
              启程塾
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, var(--blue) 0%, #4C9EFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                升学 OS
              </span>
            </h1>

            {/* 副标题 */}
            <p
              className="text-lg leading-relaxed mb-9"
              style={{ color: "var(--gray-500)", maxWidth: "440px" }}
            >
              专为中国留学生打造的日本大学（学部）升学平台。
              <br />
              院校库 · EJU/JLPT指南 · 出愿时间表，一站式备考参考。
            </p>

            {/* CTA 按钮组 */}
            <div className="flex flex-wrap gap-3">
              <Link href="/universities">
                <button className="btn-red">
                  <Search className="w-4 h-4" />
                  搜索院校库
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/schedule">
                <button className="btn-outline-blue">
                  <Calendar className="w-4 h-4" />
                  查看出愿日程
                </button>
              </Link>
            </div>
          </div>

          {/* 统计数据 — 白色毛玻璃卡片 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-14 slide-up-delay-2">
            {stats.map((s) => (
              <div
                key={s.label}
                className="stat-card"
              >
                <div
                  className="font-bold leading-none mb-1.5"
                  style={{
                    fontSize: "2rem",
                    fontFamily: "'Inter', sans-serif",
                    letterSpacing: "-0.04em",
                    color: s.color,
                  }}
                >
                  {s.value}
                  <span
                    className="text-sm font-semibold ml-0.5"
                    style={{ color: "var(--gray-400)" }}
                  >
                    {s.unit}
                  </span>
                </div>
                <div
                  className="text-xs font-medium"
                  style={{ color: "var(--gray-500)", letterSpacing: "0.02em" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURES — 白色 Notion 区域
      ═══════════════════════════════════════════ */}
      <section style={{ background: "var(--white)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

          <div className="mb-10 slide-up">
            <div className="section-number mb-2">CORE FEATURES</div>
            <h2
              className="font-bold"
              style={{ fontSize: "1.75rem", letterSpacing: "-0.025em", color: "var(--gray-900)" }}
            >
              三大核心功能
            </h2>
            <div className="accent-line mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <Link key={f.title} href={f.href}>
                  <div
                    className="notion-card h-full flex flex-col slide-up"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: f.iconBg }}
                      >
                        <Icon className="w-5 h-5" style={{ color: f.iconColor }} />
                      </div>
                      <span
                        className="pill-badge"
                        style={{
                          background: f.tagBg,
                          color: f.tagColor,
                          fontFamily: "'IBM Plex Mono', monospace",
                          fontSize: "0.62rem",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {f.tag}
                      </span>
                    </div>

                    <h3
                      className="font-semibold mb-2"
                      style={{ fontSize: "1.05rem", color: "var(--gray-900)", letterSpacing: "-0.015em" }}
                    >
                      {f.title}
                    </h3>
                    <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--gray-500)" }}>
                      {f.desc}
                    </p>
                    <div
                      className="mt-5 flex items-center gap-1 text-sm font-semibold"
                      style={{ color: f.ctaColor }}
                    >
                      {f.cta}
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          QUICK ACCESS + TIMELINE
      ═══════════════════════════════════════════ */}
      <section
        style={{
          background: "var(--gray-50)",
          borderTop: "1px solid var(--gray-200)",
          borderBottom: "1px solid var(--gray-200)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* 快速链接 */}
            <div>
              <div className="section-number mb-2">QUICK ACCESS</div>
              <h2
                className="font-bold mb-6"
                style={{ fontSize: "1.25rem", color: "var(--gray-900)", letterSpacing: "-0.02em" }}
              >
                热门院校 &amp; 近期考试
              </h2>
              <div className="flex flex-col gap-2">
                {quickLinks.map((link) => (
                  <Link key={link.label} href={link.href}>
                    <div
                      className="flex items-center justify-between px-4 py-3 rounded-xl bg-white transition-all duration-150"
                      style={{ border: "1px solid var(--gray-200)" }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--blue)";
                        (e.currentTarget as HTMLElement).style.boxShadow =
                          "0 2px 12px rgba(0,82,204,0.08)";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--gray-200)";
                        (e.currentTarget as HTMLElement).style.boxShadow = "none";
                      }}
                    >
                      <span className="text-sm font-medium" style={{ color: "var(--gray-700)" }}>
                        {link.label}
                      </span>
                      <span
                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(0,82,204,0.07)",
                          color: link.color,
                          fontFamily: "'IBM Plex Mono', monospace",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {link.tag}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* 时间线 — 浅色 Linear 风格卡片 */}
            <div>
              <div className="section-number mb-2">STUDY TIMELINE</div>
              <h2
                className="font-bold mb-6"
                style={{ fontSize: "1.25rem", color: "var(--gray-900)", letterSpacing: "-0.02em" }}
              >
                备考关键时间节点
              </h2>

              {/* 浅色时间线卡片 */}
              <div
                className="rounded-xl overflow-hidden"
                style={{
                  background: "var(--white)",
                  border: "1px solid var(--gray-200)",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                {/* 顶部渐变彩线 — Linear 标志性细节 */}
                <div
                  style={{
                    height: "2px",
                    background:
                      "linear-gradient(90deg, var(--red) 0%, var(--blue) 50%, transparent 100%)",
                  }}
                />
                <div className="p-5">
                  <div className="relative">
                    {/* 竖线 */}
                    <div
                      className="absolute left-[7px] top-3 bottom-3 w-px"
                      style={{ background: "var(--gray-200)" }}
                    />
                    <div className="flex flex-col gap-4">
                      {timeline.map((item) => (
                        <div key={item.event} className="flex items-start gap-4">
                          {/* 圆点 */}
                          <div
                            className="w-3.5 h-3.5 rounded-full flex-shrink-0 mt-0.5 z-10"
                            style={{
                              background: item.dot,
                              border: "2px solid white",
                              boxShadow: `0 0 0 1px ${item.dot}`,
                            }}
                          />
                          <div>
                            <div
                              className="text-xs mb-0.5"
                              style={{
                                color: "var(--gray-400)",
                                fontFamily: "'IBM Plex Mono', monospace",
                                letterSpacing: "0.04em",
                              }}
                            >
                              {item.time}
                            </div>
                            <div
                              className="text-sm font-medium"
                              style={{ color: "var(--gray-700)" }}
                            >
                              {item.event}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/schedule">
                <button
                  className="mt-4 flex items-center gap-1.5 text-sm font-semibold transition-colors"
                  style={{ color: "var(--blue)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--blue-hover)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--blue)";
                  }}
                >
                  查看完整时间表
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SERVICES — 增值服务
      ═══════════════════════════════════════════ */}
      <section style={{ background: "var(--white)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-10">
            <div className="section-number mb-2">SERVICES</div>
            <h2
              className="font-bold"
              style={{ fontSize: "1.75rem", letterSpacing: "-0.025em", color: "var(--gray-900)" }}
            >
              增值服务
            </h2>
            <div className="accent-line mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {services.map((s) => (
              <Link key={s.title} href={s.href}>
                <div className="notion-card h-full flex flex-col">
                  <div className="mb-3">
                    <span
                      className="pill-badge text-xs font-semibold"
                      style={{ background: s.badgeBg, color: s.badgeColor }}
                    >
                      {s.badge}
                    </span>
                  </div>
                  <h3
                    className="font-semibold mb-2"
                    style={{ fontSize: "1rem", color: "var(--gray-900)", letterSpacing: "-0.01em" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--gray-500)" }}>
                    {s.desc}
                  </p>
                  <div
                    className="mt-4 flex items-center gap-1 text-sm font-semibold"
                    style={{ color: s.badgeColor }}
                  >
                    了解详情
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          DISCLAIMER
      ═══════════════════════════════════════════ */}
      <section style={{ background: "var(--white)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div
            className="rounded-xl px-5 py-4"
            style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)" }}
          >
            <p className="text-xs leading-relaxed" style={{ color: "var(--gray-400)" }}>
              <strong style={{ color: "var(--gray-500)" }}>数据声明：</strong>
              本站所有院校信息、考试日程、出愿要求等数据均整理自各大学官网、JASSO及公开资料，仅供参考。
              由于各校政策每年可能调整，请务必在出愿前登录目标院校官网核实最新要求。
              本站不承担因信息滞后或偏差造成的任何损失。
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
