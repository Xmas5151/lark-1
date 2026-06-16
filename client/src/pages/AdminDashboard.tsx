import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import {
  ShieldCheck, Search, Users, BookOpen, Mic, LogOut,
  ChevronDown, ChevronUp, CheckCircle2, Clock, AlertCircle,
  GraduationCap, Building2, Zap, XCircle, Eye, RefreshCw, Database, Timer, CheckCircle, PauseCircle
} from "lucide-react";

// ─── 状态标签 ─────────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, { label: string; className: string }> = {
    pending: { label: "待处理", className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
    reviewing: { label: "审核中", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
    done: { label: "已完成", className: "bg-green-500/20 text-green-400 border-green-500/30" },
  };
  const s = map[status] ?? { label: status, className: "bg-slate-500/20 text-slate-400 border-slate-500/30" };
  return <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs border ${s.className}`}>{s.label}</span>;
};

// ─── 付款状态标签 ─────────────────────────────────────────────────────────────
const PaymentBadge = ({ status }: { status: string }) => {
  const map: Record<string, { label: string; className: string }> = {
    unpaid: { label: "未付款", className: "bg-slate-500/20 text-slate-400 border-slate-500/30" },
    pending_review: { label: "待审批", className: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
    approved: { label: "已审批通过", className: "bg-green-500/20 text-green-400 border-green-500/30" },
    rejected: { label: "已驳回", className: "bg-red-500/20 text-red-400 border-red-500/30" },
  };
  const s = map[status] ?? { label: status, className: "bg-slate-500/20 text-slate-400 border-slate-500/30" };
  return <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs border ${s.className}`}>{s.label}</span>;
};

// ─── 加急审批列表组件 ─────────────────────────────────────────────────────────
function UrgentApprovalPanel() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const utils = trpc.useUtils();
  const listQuery = trpc.admin.listWritingSubmissions.useQuery({
    page: 1, pageSize: 50,
  }, { refetchInterval: 30_000 });
  const approveMutation = trpc.admin.approvePayment.useMutation({
    onSuccess: (data, vars) => {
      toast.success(vars.action === "approve" ? "已审批通过，学员将收到通知" : "已驳回缴费申请");
      utils.admin.listWritingSubmissions.invalidate();
    },
    onError: (err) => toast.error(err.message || "操作失败"),
  });

  const pending = listQuery.data?.rows.filter(r => r.serviceType === "urgent" && r.paymentStatus === "pending_review") ?? [];
  const approved = listQuery.data?.rows.filter(r => r.serviceType === "urgent" && r.paymentStatus === "approved") ?? [];
  const rejected = listQuery.data?.rows.filter(r => r.serviceType === "urgent" && r.paymentStatus === "rejected") ?? [];

  const renderRow = (w: NonNullable<typeof listQuery.data>["rows"][0], showActions: boolean) => (
    <div key={w.id} className="bg-slate-700/40 rounded-xl p-4 border border-slate-600/30 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-white text-sm font-semibold">{w.name}</span>
            <span className="text-slate-400 text-xs">{w.wechat}</span>
            <PaymentBadge status={w.paymentStatus ?? "unpaid"} />
          </div>
          <p className="text-slate-400 text-xs mt-1">{w.university} · {w.faculty}</p>
          <p className="text-slate-500 text-xs">截止：{w.deadline} · 提交：{new Date(w.createdAt).toLocaleDateString("zh-CN")}</p>
        </div>
        {w.paymentScreenshotUrl && (
          <button
            onClick={() => setPreviewUrl(w.paymentScreenshotUrl!)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition-all bg-slate-600/40 border-slate-500/50 text-slate-300 hover:border-blue-500/50 hover:text-blue-300"
          >
            <Eye className="w-3.5 h-3.5" />查看截图
          </button>
        )}
      </div>
      {showActions && (
        <div className="flex items-center gap-2 pt-1">
          <Button
            size="sm"
            className="h-7 text-xs bg-green-600 hover:bg-green-500 text-white border-0 gap-1"
            disabled={approveMutation.isPending}
            onClick={() => approveMutation.mutate({ id: w.id, action: "approve" })}
          >
            <CheckCircle2 className="w-3 h-3" />审批通过
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-xs border-red-500/50 text-red-400 hover:bg-red-500/10 bg-transparent gap-1"
            disabled={approveMutation.isPending}
            onClick={() => approveMutation.mutate({ id: w.id, action: "reject" })}
          >
            <XCircle className="w-3 h-3" />驳回
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* 截图预览弹窗 */}
      {previewUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setPreviewUrl(null)}
        >
          <div className="relative max-w-lg w-full mx-4" onClick={e => e.stopPropagation()}>
            <img src={previewUrl} alt="缴费截图" className="w-full rounded-xl" />
            <button
              onClick={() => setPreviewUrl(null)}
              className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-white text-slate-900 flex items-center justify-center text-sm font-bold shadow-lg"
            >×</button>
          </div>
        </div>
      )}
      {/* 待审批 */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-amber-400" />
          <h3 className="text-white font-semibold text-sm">待审批</h3>
          {pending.length > 0 && (
            <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center font-bold">{pending.length}</span>
          )}
        </div>
        {listQuery.isLoading ? (
          <p className="text-slate-500 text-sm">加载中...</p>
        ) : pending.length === 0 ? (
          <p className="text-slate-600 text-sm">暂无待审批的加急申请</p>
        ) : (
          <div className="space-y-3">{pending.map(w => renderRow(w, true))}</div>
        )}
      </div>
      {/* 已审批通过 */}
      {approved.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <h3 className="text-white font-semibold text-sm">已审批通过 ({approved.length})</h3>
          </div>
          <div className="space-y-3">{approved.map(w => renderRow(w, false))}</div>
        </div>
      )}
      {/* 已驳回 */}
      {rejected.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-4 h-4 text-red-400" />
            <h3 className="text-white font-semibold text-sm">已驳回 ({rejected.length})</h3>
          </div>
          <div className="space-y-3">{rejected.map(w => renderRow(w, false))}</div>
        </div>
      )}
    </div>
  );
}

// ─── 学员进度展开卡片 ─────────────────────────────────────────────────────────

function StudentProgressCard({ wechat, name, schoolCount }: { wechat: string; name: string; schoolCount: number }) {
  const [expanded, setExpanded] = useState(false);
  const [activeSchool, setActiveSchool] = useState<{ university: string; faculty: string } | null>(null);

  const schoolsQuery = trpc.adminAuth.getStudentSchools.useQuery(
    { wechat },
    { enabled: expanded }
  );

  const writingQuery = trpc.adminAuth.getStudentWritingProgress.useQuery(
    { wechat, university: activeSchool?.university ?? "", faculty: activeSchool?.faculty ?? "" },
    { enabled: !!activeSchool }
  );

  const interviewQuery = trpc.adminAuth.getStudentInterviewProgress.useQuery(
    { wechat, university: activeSchool?.university ?? "", faculty: activeSchool?.faculty ?? "" },
    { enabled: !!activeSchool }
  );

  return (
    <Card className="bg-slate-800/50 border-slate-700/50 hover:border-slate-600/50 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-red-600/20 border border-red-500/30 flex items-center justify-center">
              <span className="text-red-400 font-bold text-sm">{name.charAt(0)}</span>
            </div>
            <div>
              <p className="text-white font-medium text-sm">{name}</p>
              <p className="text-slate-400 text-xs">微信：{wechat}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-slate-400 border-slate-600 text-xs">
              {schoolCount} 所学校
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded(!expanded)}
              className="text-slate-400 hover:text-white h-8 px-2"
            >
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </CardHeader>

      {expanded && (
        <CardContent className="pt-0 border-t border-slate-700/50">
          {schoolsQuery.isLoading ? (
            <p className="text-slate-400 text-sm py-3 text-center">加载中...</p>
          ) : schoolsQuery.data?.length === 0 ? (
            <p className="text-slate-500 text-sm py-3 text-center">暂无绑定学校</p>
          ) : (
            <div className="mt-3 space-y-2">
              <p className="text-slate-400 text-xs font-medium mb-2">出愿学校列表</p>
              <div className="flex flex-wrap gap-2">
                {schoolsQuery.data?.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSchool(
                      activeSchool?.university === s.university && activeSchool?.faculty === s.faculty
                        ? null
                        : { university: s.university, faculty: s.faculty }
                    )}
                    className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${
                      activeSchool?.university === s.university && activeSchool?.faculty === s.faculty
                        ? "bg-red-600/30 border-red-500/50 text-red-300"
                        : "bg-slate-700/50 border-slate-600/50 text-slate-300 hover:border-slate-500"
                    }`}
                  >
                    <span className="font-medium">{s.university}</span>
                    <span className="text-slate-400 mx-1">·</span>
                    <span>{s.faculty}</span>
                  </button>
                ))}
              </div>

              {activeSchool && (
                <div className="mt-4 space-y-4">
                  {/* 志望理由书进度 */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-3.5 h-3.5 text-blue-400" />
                      <span className="text-slate-300 text-xs font-medium">志望理由书修改记录</span>
                      <span className="text-slate-500 text-xs">（{activeSchool.university} · {activeSchool.faculty}）</span>
                    </div>
                    {writingQuery.isLoading ? (
                      <p className="text-slate-500 text-xs pl-5">加载中...</p>
                    ) : writingQuery.data?.length === 0 ? (
                      <p className="text-slate-600 text-xs pl-5">暂无提交记录</p>
                    ) : (
                      <div className="space-y-2 pl-5">
                        {writingQuery.data?.map((w, i) => (
                          <div key={w.id} className="bg-slate-700/40 rounded-lg p-3 border border-slate-600/30">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-slate-300 text-xs">第 {i + 1} 次提交</span>
                              <StatusBadge status={w.status} />
                            </div>
                            <p className="text-slate-400 text-xs">截止：{w.deadline}</p>
                            {w.adminNotes && (
                              <p className="text-yellow-400/80 text-xs mt-1">备注：{w.adminNotes}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* 面试辅导进度 */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Mic className="w-3.5 h-3.5 text-purple-400" />
                      <span className="text-slate-300 text-xs font-medium">面试辅导预约记录</span>
                    </div>
                    {interviewQuery.isLoading ? (
                      <p className="text-slate-500 text-xs pl-5">加载中...</p>
                    ) : interviewQuery.data?.length === 0 ? (
                      <p className="text-slate-600 text-xs pl-5">暂无预约记录</p>
                    ) : (
                      <div className="space-y-2 pl-5">
                        {interviewQuery.data?.map((iv, i) => (
                          <div key={iv.id} className="bg-slate-700/40 rounded-lg p-3 border border-slate-600/30">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-slate-300 text-xs">
                                第 {i + 1} 次 · {iv.serviceType === "script" ? "面试稿梳理" : "模拟面试"}
                              </span>
                              <StatusBadge status={iv.status} />
                            </div>
                            <p className="text-slate-400 text-xs">面试日期：{iv.interviewDate}</p>
                            <p className="text-slate-400 text-xs">辅导日期：{iv.coachingDate}</p>
                            {iv.adminNotes && (
                              <p className="text-yellow-400/80 text-xs mt-1">备注：{iv.adminNotes}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}

// ─── 主页面 ───────────────────────────────────────────────────────────────────

export default function AdminDashboardNew() {
  const [, navigate] = useLocation();
  const [keyword, setKeyword] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [selectedCron, setSelectedCron] = useState("0 */30 * * * *");

  // 验证管理员 session
  const meQuery = trpc.adminAuth.me.useQuery(undefined, { retry: false });
  const logoutMutation = trpc.adminAuth.logout.useMutation({
    onSuccess: () => {
      toast.success("已退出登录");
      navigate("/admin-login");
    },
  });

  // 未登录时跳转
  useEffect(() => {
    if (!meQuery.isLoading && meQuery.data === null) {
      navigate("/admin-login");
    }
  }, [meQuery.isLoading, meQuery.data, navigate]);

  const studentsQuery = trpc.adminAuth.listStudents.useQuery(
    { keyword: keyword || undefined },
    { enabled: !!meQuery.data }
  );

  const larkSyncMutation = trpc.adminAuth.syncFromLark.useMutation({
    onSuccess: (result) => {
      const universityImported = result.universities.reduce((sum, item) => sum + item.imported, 0);
      const scheduleImported = result.schedules.reduce((sum, item) => sum + item.imported, 0);
      toast.success(`Lark 同步完成：院校 ${universityImported} 条，日程 ${scheduleImported} 条`);
      studentsQuery.refetch();
    },
    onError: (error) => {
      toast.error(error.message || "Lark 同步失败，请检查服务端环境变量和飞书权限");
    },
  });

  // ─── 自动同步配置 ─────────────────────────────────────────────────────────────
  const autoSyncConfigQuery = trpc.adminAuth.getLarkAutoSyncConfig.useQuery(
    undefined,
    { enabled: !!meQuery.data, refetchInterval: 60_000 }
  );
  const utils = trpc.useUtils();

  const enableAutoSyncMutation = trpc.adminAuth.enableLarkAutoSync.useMutation({
    onSuccess: (data) => {
      toast.success(data.action === "created" ? "自动同步已启用" : "自动同步频率已更新");
      utils.adminAuth.getLarkAutoSyncConfig.invalidate();
    },
    onError: (err) => toast.error(err.message || "启用自动同步失败"),
  });

  const disableAutoSyncMutation = trpc.adminAuth.disableLarkAutoSync.useMutation({
    onSuccess: () => {
      toast.success("自动同步已暂停");
      utils.adminAuth.getLarkAutoSyncConfig.invalidate();
    },
    onError: (err) => toast.error(err.message || "暂停自动同步失败"),
  });

  // 当配置加载完成后，同步 selectedCron
  useEffect(() => {
    if (autoSyncConfigQuery.data?.cronExpression) {
      setSelectedCron(autoSyncConfigQuery.data.cronExpression);
    }
  }, [autoSyncConfigQuery.data?.cronExpression]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setKeyword(searchInput.trim());
  };

  if (meQuery.isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-slate-400 text-sm">验证身份中...</div>
      </div>
    );
  }

  if (!meQuery.data) return null;

  const admin = meQuery.data;

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* 顶部导航 */}
      <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-600/20 border border-red-500/30 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-red-400" />
            </div>
            <div>
              <span className="text-white font-semibold text-sm">启程塾管理后台</span>
              <span className="text-slate-500 text-xs ml-2">· 学员进度管理</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-sm hidden sm:block">
              {admin.displayName ?? admin.username}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => logoutMutation.mutate()}
              className="text-slate-400 hover:text-white h-8 gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">退出</span>
            </Button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          <Card className="bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Users className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{studentsQuery.data?.length ?? "—"}</p>
                  <p className="text-slate-400 text-xs">在册学员</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700/50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {studentsQuery.data?.reduce((s, r) => s + r.schoolCount, 0) ?? "—"}
                  </p>
                  <p className="text-slate-400 text-xs">出愿学校总数</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700/50 col-span-2 sm:col-span-1">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">
                    {studentsQuery.data
                      ? (studentsQuery.data.reduce((s, r) => s + r.schoolCount, 0) / Math.max(studentsQuery.data.length, 1)).toFixed(1)
                      : "—"}
                  </p>
                  <p className="text-slate-400 text-xs">人均出愿学校</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-slate-800/50 border-slate-700/50 mb-6">
          <CardContent className="p-4 space-y-4">
            {/* 手动同步行 */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/20 flex items-center justify-center shrink-0">
                  <Database className="w-4 h-4 text-cyan-300" />
                </div>
                <div>
                  <h2 className="text-white font-semibold text-sm">Lark 多维表格同步</h2>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                    修改飞书多维表格后，点击此按鈕将院校库与出愿日程写入网站数据库。页面读取数据库；首次同步前会自动使用内置数据兆底。
                  </p>
                </div>
              </div>
              <Button
                type="button"
                size="sm"
                disabled={larkSyncMutation.isPending}
                onClick={() => larkSyncMutation.mutate()}
                className="bg-cyan-600 hover:bg-cyan-500 text-white gap-1.5 shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${larkSyncMutation.isPending ? "animate-spin" : ""}`} />
                {larkSyncMutation.isPending ? "同步中..." : "立即同步 Lark"}
              </Button>
            </div>

            {/* 分隔线 */}
            <div className="border-t border-slate-700/50" />

            {/* 自动同步设置行 */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0">
                  <Timer className="w-4 h-4 text-violet-300" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-white font-semibold text-sm">自动定时同步</h2>
                    {autoSyncConfigQuery.data?.enabled ? (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs bg-green-500/20 text-green-400 border border-green-500/30">
                        <CheckCircle className="w-3 h-3" />已启用
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs bg-slate-500/20 text-slate-400 border border-slate-500/30">
                        <PauseCircle className="w-3 h-3" />已暂停
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                    启用后系统将按设定频率自动拉取 Lark 数据并写入数据库，用户刷新页面即可看到最新内容。
                    {autoSyncConfigQuery.data?.lastAutoSyncedAt && (
                      <span className="block mt-0.5 text-slate-500">
                        上次自动同步：{new Date(autoSyncConfigQuery.data.lastAutoSyncedAt).toLocaleString("zh-CN")}
                        {autoSyncConfigQuery.data.lastSyncResult && ` · ${autoSyncConfigQuery.data.lastSyncResult}`}
                      </span>
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Select
                  value={selectedCron}
                  onValueChange={setSelectedCron}
                  disabled={enableAutoSyncMutation.isPending || disableAutoSyncMutation.isPending}
                >
                  <SelectTrigger className="h-8 text-xs bg-slate-700 border-slate-600 text-slate-200 w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700 text-slate-200">
                    <SelectItem value="0 */5 * * * *" className="text-xs">每 5 分钟</SelectItem>
                    <SelectItem value="0 */15 * * * *" className="text-xs">每 15 分钟</SelectItem>
                    <SelectItem value="0 */30 * * * *" className="text-xs">每 30 分钟</SelectItem>
                    <SelectItem value="0 0 * * * *" className="text-xs">每 1 小时</SelectItem>
                    <SelectItem value="0 0 */6 * * *" className="text-xs">每 6 小时</SelectItem>
                  </SelectContent>
                </Select>
                {autoSyncConfigQuery.data?.enabled ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={disableAutoSyncMutation.isPending || enableAutoSyncMutation.isPending}
                    onClick={() => disableAutoSyncMutation.mutate()}
                    className="h-8 text-xs border-slate-600 text-slate-300 hover:text-white bg-transparent gap-1"
                  >
                    <PauseCircle className="w-3.5 h-3.5" />
                    {disableAutoSyncMutation.isPending ? "暂停中..." : "暂停自动"}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    disabled={enableAutoSyncMutation.isPending || disableAutoSyncMutation.isPending}
                    onClick={() => enableAutoSyncMutation.mutate({ cronExpression: selectedCron })}
                    className="h-8 text-xs bg-violet-600 hover:bg-violet-500 text-white gap-1"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    {enableAutoSyncMutation.isPending ? "启用中..." : "启用自动"}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

                {/* 标签页导航 */}
        <Tabs defaultValue="students">
          <TabsList className="bg-slate-800 border border-slate-700 mb-5">
            <TabsTrigger value="students" className="data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400 gap-1.5">
              <Users className="w-3.5 h-3.5" />学员进度
            </TabsTrigger>
            <TabsTrigger value="urgent" className="data-[state=active]:bg-amber-600 data-[state=active]:text-white text-slate-400 gap-1.5">
              <Zap className="w-3.5 h-3.5" />加急审批
            </TabsTrigger>
          </TabsList>

          {/* 学员进度面板 */}
          <TabsContent value="students">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-400" />
                  学员进度总览
                </h2>
                <form onSubmit={handleSearch} className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                    <Input
                      placeholder="搜索姓名或微信号..."
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      className="pl-8 h-8 text-sm bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 w-48 sm:w-64"
                    />
                  </div>
                  <Button type="submit" size="sm" variant="outline" className="h-8 border-slate-700 text-slate-300 hover:text-white bg-transparent">
                    搜索
                  </Button>
                  {keyword && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-8 text-slate-400"
                      onClick={() => { setKeyword(""); setSearchInput(""); }}
                    >
                      清除
                    </Button>
                  )}
                </form>
              </div>
              {studentsQuery.isLoading ? (
                <div className="text-center py-12 text-slate-500 text-sm">加载学员数据中...</div>
              ) : studentsQuery.data?.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-10 h-10 text-slate-700 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">
                    {keyword ? `未找到"${keyword}"相关学员` : "暂无学员数据"}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {studentsQuery.data?.map((s) => (
                    <StudentProgressCard
                      key={s.wechat}
                      wechat={s.wechat}
                      name={s.name}
                      schoolCount={s.schoolCount}
                    />
                  ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* 加急审批面板 */}
          <TabsContent value="urgent">
            <UrgentApprovalPanel />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
