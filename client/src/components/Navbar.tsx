// Navbar — Apple × Notion × Linear
// 深色 Hero 区：Linear 深色毛玻璃导航
// 滚动后：白色毛玻璃 Notion 风格

import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "首页",       href: "/" },
  { label: "考试指南",   href: "/exams" },
  { label: "院校库",     href: "/universities" },
  { label: "出愿时间表", href: "/schedule" },
  { label: "出愿清单",   href: "/checklist" },
  { label: "志望理由书", href: "/writing-service" },
  { label: "面试辅导",   href: "/interview-service" },
  { label: "我的服务",   href: "/my-services" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hero 区现在是浅色背景图，始终保持白色风格
  // 首页未滚动时：白色半透明毛玻璃；滚动后：白色实底
  const isHome = location === "/";
  const isDark = false; // 改回浅色，始终白色

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? "rgba(255,255,255,0.95)"
          : "rgba(255,255,255,0.75)",
        backdropFilter: "blur(20px) saturate(200%)",
        WebkitBackdropFilter: "blur(20px) saturate(200%)",
        borderBottom: scrolled
          ? "1px solid #E3E3E0"
          : "1px solid rgba(255,255,255,0.6)",
        boxShadow: scrolled ? "0 1px 12px rgba(0,0,0,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[60px]">

          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2.5 select-none">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold text-white"
                style={{ background: "var(--red)", fontFamily: "'IBM Plex Mono', monospace" }}
              >
                QC
              </div>
              <span
                className="text-[15px] font-semibold tracking-tight transition-colors duration-300"
                style={{
                  color: isDark ? "rgba(255,255,255,0.92)" : "var(--gray-900)",
                  fontFamily: "'Inter','Noto Sans SC',sans-serif",
                }}
              >
                启程塾升学OS
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive =
                item.href === "/" ? location === "/" : location.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href}>
                  <div
                    className="nav-link px-3 py-1.5 rounded-md transition-all duration-150"
                    style={{
                      color: isDark
                        ? isActive ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.5)"
                        : isActive ? "var(--blue)" : "var(--gray-500)",
                      background: isActive
                        ? isDark ? "rgba(255,255,255,0.08)" : "var(--blue-soft)"
                        : "transparent",
                      fontWeight: isActive ? 600 : 500,
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = isDark
                          ? "rgba(255,255,255,0.85)"
                          : "var(--gray-700)";
                        (e.currentTarget as HTMLElement).style.background = isDark
                          ? "rgba(255,255,255,0.06)"
                          : "var(--gray-100)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.color = isDark
                          ? "rgba(255,255,255,0.5)"
                          : "var(--gray-500)";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                      }
                    }}
                  >
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-md transition-colors"
            style={{ color: isDark ? "rgba(255,255,255,0.6)" : "var(--gray-500)" }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-200"
        style={{
          maxHeight: mobileOpen ? "500px" : "0px",
          opacity: mobileOpen ? 1 : 0,
          background: "rgba(255,255,255,0.98)",
          borderTop: mobileOpen ? "1px solid #E3E3E0" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-2 pb-4 flex flex-col gap-0.5">
          {navItems.map((item) => {
            const isActive =
              item.href === "/" ? location === "/" : location.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className="px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between"
                  style={{
                    color: isActive ? "var(--blue)" : "var(--gray-700)",
                    background: isActive ? "var(--blue-soft)" : "transparent",
                    fontWeight: isActive ? 600 : 400,
                  }}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: "var(--blue)" }}
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
