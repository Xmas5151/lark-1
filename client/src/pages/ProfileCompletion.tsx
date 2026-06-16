import { type FormEvent, useMemo, useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { BookOpenCheck, GraduationCap, Loader2, LogOut, ShieldCheck, UserRoundCheck } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

type Subject = "liberal_arts" | "science";

const subjectOptions: Array<{ value: Subject; label: string; desc: string }> = [
  { value: "liberal_arts", label: "文科", desc: "适用于文学、教育、经济、经营、法学、社会学等方向" },
  { value: "science", label: "理科", desc: "适用于理学、工学、农学、医学、情报等方向" },
];

function normalizeChineseName(value: string) {
  return value.replace(/\s+/g, "");
}

function isValidChineseName(value: string) {
  return /^[\u4e00-\u9fff·・•]{2,20}$/.test(normalizeChineseName(value));
}

export default function ProfileCompletion() {
  const [chineseName, setChineseName] = useState("");
  const [subject, setSubject] = useState<Subject | "">("");
  const utils = trpc.useUtils();
  const { user, logout } = useAuth();

  const normalizedName = useMemo(() => normalizeChineseName(chineseName), [chineseName]);
  const canSubmit = isValidChineseName(chineseName) && Boolean(subject);

  const completeProfileMutation = trpc.auth.completeProfile.useMutation({
    onSuccess: async (data) => {
      if (data.user) {
        utils.auth.me.setData(undefined, data.user);
      }
      await utils.auth.me.invalidate();
      toast.success("学生信息确认完成", {
        description: "已通过当前预留 CRM 校验流程，正在进入学员系统。",
      });
    },
    onError: (err) => {
      toast.error("信息确认失败", { description: err.message || "请稍后重试，或联系老师处理。" });
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidChineseName(chineseName)) {
      toast.error("请填写 2-20 个汉字的简体中文姓名");
      return;
    }
    if (!subject) {
      toast.error("请选择你的学科属性");
      return;
    }
    completeProfileMutation.mutate({ chineseName: normalizedName, subject });
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-10"
      style={{
        background:
          "radial-gradient(circle at top left, rgba(0,82,204,0.16), transparent 34%), radial-gradient(circle at bottom right, rgba(232,0,45,0.12), transparent 32%), linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 48%, #F5F7FB 100%)",
      }}
    >
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 items-center">
        <section className="space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold tracking-[0.18em] text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            FIRST LOGIN PROFILE CHECK
          </div>

          <div>
            <h1
              className="font-bold leading-[1.04] tracking-[-0.05em]"
              style={{
                fontSize: "clamp(2.5rem, 5vw, 5rem)",
                color: "var(--gray-900)",
                fontFamily: "'Inter','Noto Sans SC',sans-serif",
              }}
            >
              完成学生信息确认
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, var(--blue) 0%, #4C9EFF 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                再进入系统
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8" style={{ color: "var(--gray-500)" }}>
              你已通过微信扫码登录。首次进入学员系统前，需要填写本人简体中文姓名并选择学科属性。系统会预留 CRM 学生信息核对步骤；当前 CRM 暂未接入，因此提交后会先按规则直接放行。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: UserRoundCheck, title: "本人姓名", desc: "请填写与内部学员资料一致的中文姓名。" },
              { icon: GraduationCap, title: "文理属性", desc: "用于后续按文科/理科区分服务内容。" },
              { icon: ShieldCheck, title: "CRM 核对", desc: "接口已预留，当前暂时自动通过。" },
            ].map((item) => {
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
          <form onSubmit={handleSubmit} className="rounded-[1.5rem] border border-slate-100 bg-gradient-to-b from-slate-50 to-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg shadow-blue-900/10 ring-1 ring-slate-100">
                  <BookOpenCheck className="h-7 w-7" style={{ color: "var(--blue)" }} />
                </div>
                <h2 className="mt-5 text-2xl font-bold tracking-[-0.03em]" style={{ color: "var(--gray-900)" }}>
                  首次登录信息
                </h2>
                <p className="mt-2 text-sm leading-6" style={{ color: "var(--gray-500)" }}>
                  当前微信昵称：{user?.name || "微信用户"}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                切换账号
              </button>
            </div>

            <div className="mt-7 space-y-5">
              <label className="block">
                <span className="text-sm font-bold" style={{ color: "var(--gray-900)" }}>简体中文姓名</span>
                <input
                  value={chineseName}
                  onChange={(event) => setChineseName(event.target.value)}
                  placeholder="例如：张同学"
                  autoComplete="name"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
                <span className="mt-2 block text-xs leading-5" style={{ color: "var(--gray-500)" }}>
                  请填写 2-20 个汉字。系统会自动去除姓名中的空格。
                </span>
              </label>

              <div>
                <div className="text-sm font-bold" style={{ color: "var(--gray-900)" }}>学科属性</div>
                <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {subjectOptions.map((option) => {
                    const active = subject === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setSubject(option.value)}
                        className="rounded-2xl border p-4 text-left transition-all"
                        style={{
                          borderColor: active ? "var(--blue)" : "rgb(226 232 240)",
                          background: active ? "rgba(0,82,204,0.08)" : "#FFFFFF",
                          boxShadow: active ? "0 12px 28px rgba(0,82,204,0.12)" : "none",
                        }}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-base font-bold" style={{ color: "var(--gray-900)" }}>{option.label}</span>
                          <span
                            className="h-4 w-4 rounded-full border"
                            style={{
                              borderColor: active ? "var(--blue)" : "rgb(203 213 225)",
                              background: active ? "var(--blue)" : "#FFFFFF",
                            }}
                          />
                        </div>
                        <p className="mt-2 text-xs leading-5" style={{ color: "var(--gray-500)" }}>{option.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50/70 px-4 py-3 text-xs leading-6 text-blue-800">
                提交后系统会调用预留的 CRM 核对流程。当前 CRM 暂未接入，因此本次会自动核对通过并进入学员系统；后续接入 CRM 时无需改变前端流程。
              </div>

              <button
                type="submit"
                disabled={!canSubmit || completeProfileMutation.isPending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold text-white transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  background: "linear-gradient(135deg, var(--blue) 0%, #2F80ED 100%)",
                  boxShadow: "0 14px 28px rgba(0,82,204,0.22)",
                }}
              >
                {completeProfileMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                {completeProfileMutation.isPending ? "正在核对信息" : "确认并进入系统"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
