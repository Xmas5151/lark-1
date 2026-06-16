// Footer — Linear 深色风格，与 Hero 区呼应

import { Link } from "wouter";

const navLinks = [
  { label: "院校库搜索",           href: "/universities" },
  { label: "EJU / JLPT 考试指南", href: "/exams" },
  { label: "出愿时间表",           href: "/schedule" },
  { label: "出愿准备清单",         href: "/checklist" },
  { label: "志望理由书修改",       href: "/writing-service" },
  { label: "面试辅导服务",         href: "/interview-service" },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--gray-50)",
        borderTop: "1px solid var(--gray-200)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 顶部彩色渐变线 — Linear 标志性细节 */}
      <div
        style={{
          height: "2px",
          background:
            "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* 品牌区 */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold text-white"
                style={{
                  background: "var(--red)",
                  fontFamily: "'IBM Plex Mono', monospace",
                }}
              >
                QC
              </div>
              <span
                className="text-[15px] font-semibold tracking-tight"
                style={{
                  color: "var(--gray-900)",
                  fontFamily: "'Inter','Noto Sans SC',sans-serif",
                }}
              >
                启程塾升学OS
              </span>
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--gray-400)", maxWidth: "240px" }}
            >
              面向中国留学生的日本大学（学部）升学导航平台，提供院校库、考试指南、出愿日程等核心功能。
            </p>
          </div>

          {/* 导航链接 */}
          <div>
            <div
              className="text-xs font-semibold mb-4 uppercase tracking-widest"
              style={{
                color: "var(--gray-400)",
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            >
              Navigation
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="text-sm transition-colors duration-150 cursor-pointer"
                    style={{ color: "var(--gray-500)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "var(--gray-900)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "var(--gray-500)";
                    }}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* 免责声明 */}
          <div>
            <div
              className="text-xs font-semibold mb-4 uppercase tracking-widest"
              style={{
                color: "var(--gray-400)",
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            >
              Disclaimer
            </div>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--gray-400)" }}
            >
              本站所有院校信息、考试日程、出愿要求等数据均整理自各大学官网、JASSO及公开资料，仅供参考。
              请务必在出愿前登录目标院校官网核实最新要求。
            </p>
          </div>
        </div>

        {/* 底部版权 */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid var(--gray-200)" }}
        >
          <p className="text-xs" style={{ color: "var(--gray-400)" }}>
            © 2026 启程塾升学OS · 日本升学导航
          </p>
          <p
            className="text-xs"
            style={{
              color: "var(--gray-400)",
              fontFamily: "'IBM Plex Mono', monospace",
            }}
          >
            数据来源：JASSO / 各大学官网 / MEXT
          </p>
        </div>
      </div>
    </footer>
  );
}
