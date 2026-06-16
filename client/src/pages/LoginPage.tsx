import { getDemoLoginUrl, getLoginUrl } from "@/const";
import { Loader2, LockKeyhole, QrCode, ShieldCheck, UserRoundCheck } from "lucide-react";
import { useEffect, useState } from "react";

const loginFeatures = [
  {
    icon: ShieldCheck,
    title: "微信扫码认证",
    desc: "通过微信开放平台完成身份确认，登录成功后自动回到学员系统。",
  },
  {
    icon: UserRoundCheck,
    title: "自动识别学员账号",
    desc: "系统使用登录态中的账号标识匹配内部学员记录，避免手工输入微信号造成串号。",
  },
  {
    icon: LockKeyhole,
    title: "未登录不可进入系统",
    desc: "院校库、服务记录、预约和进度页面均在登录完成后开放。",
  },
];

type LoginPageProps = {
  loading?: boolean;
};

function getDefaultRedirectPath() {
  if (typeof window === "undefined") return "/";
  const current = `${window.location.pathname}${window.location.search}` || "/";
  return current;
}

export default function LoginPage({ loading = false }: LoginPageProps) {
  const [demoAuthEnabled, setDemoAuthEnabled] = useState(false);
  const redirectPath = getDefaultRedirectPath();
  const loginUrl = getLoginUrl(redirectPath);
  const demoLoginUrl = getDemoLoginUrl(redirectPath);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/auth/demo-status", {
      cache: "no-store",
      credentials: "include",
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { enabled?: boolean } | null) => {
        if (!cancelled) setDemoAuthEnabled(Boolean(data?.enabled));
      })
      .catch(() => {
        if (!cancelled) setDemoAuthEnabled(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-10"
      style={{
        background:
          "radial-gradient(circle at top left, rgba(0,82,204,0.16), transparent 34%), radial-gradient(circle at bottom right, rgba(232,0,45,0.12), transparent 32%), linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 48%, #F5F7FB 100%)",
      }}
    >
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center">
        <section className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            KEITEI GOS SECURE ENTRY
          </div>

          <div>
            <h1
              className="font-bold leading-[1.04] tracking-[-0.05em]"
              style={{
                fontSize: "clamp(2.8rem, 6vw, 5.6rem)",
                color: "var(--gray-900)",
                fontFamily: "'Inter','Noto Sans SC',sans-serif",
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
                学员系统
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8" style={{ color: "var(--gray-500)" }}>
              第一个界面只保留微信扫码登录。完成登录后，系统会使用你的登录身份进入学员页，并基于账号隔离读取服务、预约、文书和进度记录。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {loginFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="text-sm font-bold" style={{ color: "var(--gray-900)" }}>{item.title}</h2>
                  <p className="mt-2 text-xs leading-5" style={{ color: "var(--gray-500)" }}>{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-2xl shadow-blue-950/10 backdrop-blur md:p-8">
          <div className="rounded-[1.5rem] border border-slate-100 bg-gradient-to-b from-slate-50 to-white p-6 text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-lg shadow-blue-900/10 ring-1 ring-slate-100">
              {loading ? (
                <Loader2 className="h-11 w-11 animate-spin" style={{ color: "var(--blue)" }} />
              ) : (
                <QrCode className="h-12 w-12" style={{ color: "var(--blue)" }} />
              )}
            </div>

            <h2 className="mt-6 text-2xl font-bold tracking-[-0.03em]" style={{ color: "var(--gray-900)" }}>
              {loading ? "正在确认登录状态" : "微信扫码登录"}
            </h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6" style={{ color: "var(--gray-500)" }}>
              {loading
                ? "系统正在检查你的会话，请稍候。"
                : "点击下方按钮后会打开微信开放平台扫码页。扫码完成后，将自动进入你的学员系统页面。"}
            </p>

            <button
              type="button"
              disabled={loading}
              onClick={() => {
                window.location.href = loginUrl;
              }}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold text-white transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                background: "linear-gradient(135deg, var(--blue) 0%, #2F80ED 100%)",
                boxShadow: "0 14px 28px rgba(0,82,204,0.22)",
              }}
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <QrCode className="h-4 w-4" />}
              {loading ? "检查中" : "进入微信扫码登录"}
            </button>

            {demoAuthEnabled ? (
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  window.location.href = demoLoginUrl;
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-white px-5 py-4 text-sm font-bold text-blue-700 transition-all duration-150 hover:border-blue-300 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserRoundCheck className="h-4 w-4" />}
                进入演示体验
              </button>
            ) : null}

            <div className="mt-5 rounded-2xl bg-slate-50 px-4 py-3 text-left text-xs leading-5" style={{ color: "var(--gray-500)" }}>
              登录并绑定信息后将直接进入学员操作台。演示体验仅在服务端开启后显示，使用隔离的 demo 学员身份，不影响微信扫码登录。
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
