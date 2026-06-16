import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import LoginPage from "./pages/LoginPage";
import ProfileCompletion from "./pages/ProfileCompletion";
import WritingService from "./pages/WritingService";
import InterviewService from "./pages/InterviewService";
import { useAuth } from "./_core/hooks/useAuth";

/**
 * 学员系统路由：
 * - 未登录 → 登录页
 * - 已登录但未绑定信息 → 绑定信息页
 * - 已登录且已绑定 → 学员操作台（Dashboard）
 */
function StudentSystemRoutes() {
  const { loading, isAuthenticated, needsProfileCompletion } = useAuth();

  if (loading) return <LoginPage loading />;
  if (!isAuthenticated) return <LoginPage />;
  if (needsProfileCompletion) return <ProfileCompletion />;

  // 登录绑定成功后直接进入学员操作台
  return <Dashboard />;
}

function Router() {
  return (
    <Switch>
      {/* 管理员登录：账号密码登录页，独立布局 */}
      <Route path={"/admin-login"} component={AdminLogin} />
      {/* 管理员后台：账号密码保护，查看所有学员进度，独立布局 */}
      <Route path={"/admin"} component={AdminDashboard} />
      {/* 从「我的服务」进入的完整服务页，保留上传包原始页面实现 */}
      <Route path={"/writing-service"} component={WritingService} />
      <Route path={"/interview-service"} component={InterviewService} />
      {/* 学员系统：登录绑定后直接进入操作台 */}
      <Route component={StudentSystemRoutes} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
