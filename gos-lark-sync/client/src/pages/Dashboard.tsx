import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { BookOpen, GraduationCap, School, LogOut } from "lucide-react";
import EjuProgress from "@/components/dashboard/EjuProgress";
import ApplicationPlanModule from "@/components/dashboard/ApplicationPlan";
import UniversityServices from "@/components/dashboard/UniversityServices";

type Tab = "progress" | "plan" | "services";

const tabs: { key: Tab; label: string; icon: typeof BookOpen }[] = [
  { key: "progress", label: "学习进度", icon: BookOpen },
  { key: "plan", label: "报考计划", icon: GraduationCap },
  { key: "services", label: "院校服务", icon: School },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("progress");

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--gray-50)" }}>
      {/* 顶部栏 */}
      <header
        className="sticky top-0 z-40 border-b"
        style={{
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderColor: "var(--gray-200)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[56px]">
          <div className="flex items-center gap-3">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold text-white"
              style={{ background: "var(--red)", fontFamily: "'IBM Plex Mono', monospace" }}
            >
              QC
            </div>
            <span className="text-sm font-semibold tracking-tight" style={{ color: "var(--gray-900)" }}>
              学员操作台
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs" style={{ color: "var(--gray-500)" }}>
              {user?.chineseName || user?.name || "学员"}
              <span className="ml-1.5 px-1.5 py-0.5 rounded text-[10px] font-medium" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                {user?.subject === "science" ? "理科" : "文科"}
              </span>
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-xs px-2 py-1 rounded-md border transition hover:bg-slate-50"
              style={{ borderColor: "var(--gray-200)", color: "var(--gray-500)" }}
            >
              <LogOut className="w-3 h-3" />
              退出
            </button>
          </div>
        </div>
      </header>

      {/* Tab 导航 */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "var(--gray-100)" }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: active ? "white" : "transparent",
                  color: active ? "var(--blue)" : "var(--gray-500)",
                  boxShadow: active ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                  fontWeight: active ? 600 : 500,
                }}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 内容区 */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === "progress" && <EjuProgress />}
        {activeTab === "plan" && <ApplicationPlanModule />}
        {activeTab === "services" && <UniversityServices />}
      </div>
    </div>
  );
}
