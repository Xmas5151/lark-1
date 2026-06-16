# GOS Lark Sync 项目 TODO

## 数据库 & 后端迁移
- [x] 迁移 drizzle/schema.ts（含 lark_universities、lark_admission_schedules、lark_sync_config 三张表）
- [x] 执行数据库 SQL 迁移
- [x] 迁移 server/_core/env.ts（含 Lark 环境变量）
- [x] 迁移 server/db.ts（含 Lark 数据库操作函数）
- [x] 迁移 server/larkSync.ts（Lark API 同步核心逻辑）
- [x] 迁移 server/routers.ts（含所有路由：universities、admissionSchedules、adminAuth、student 等）
- [x] 更新 server/_core/index.ts（注册 /api/scheduled/lark-sync 端点）
- [x] 更新 shared/const.ts（ADMIN_COOKIE_NAME 等）

## 前端迁移
- [x] 迁移 client/index.html（字体、标题）
- [x] 迁移 client/src/index.css（主题样式）
- [x] 迁移 client/src/main.tsx（trpc 客户端配置）
- [x] 迁移 client/src/const.ts（getLoginUrl、getDemoLoginUrl）
- [x] 迁移 client/src/App.tsx（路由配置）
- [x] 迁移 client/src/_core/hooks/useAuth.ts
- [x] 迁移 client/src/hooks/useLarkData.ts
- [x] 迁移 client/src/data/（universities.ts、admissionSchedule.ts 等静态数据）
- [x] 迁移所有前端页面（Home、Universities、Schedule、Dashboard、AdminDashboard 等）

## 依赖安装
- [x] 安装 bcryptjs、multer、@types/bcryptjs、@types/multer

## 环境变量配置
- [x] 配置 LARK_APP_ID、LARK_APP_SECRET、LARK_WENKE_APP_TOKEN 等

## Lark 应用权限配置
- [x] 添加 bitable:app、bitable:app:readonly 等权限 scope
- [x] 添加 Bot 能力（机器人功能）
- [x] 发布版本 1.0.2（含 Bot 能力）— Released
- [x] Lark API 403 权限问题已解决

## 同步功能优化
- [x] 优化为批量插入（batch insert），同步耗时从超时降至 ~27 秒
- [x] 添加 Heartbeat 平台认证（生产环境仅允许 cron 调用）

## 验证
- [x] TypeScript 编译无错误
- [x] 服务器正常启动
- [x] Lark API 凭证测试通过（tenant_access_token 获取成功）
- [x] 完整同步测试通过（院校 3043 条，日程 3043 条）
- [x] 保存 Checkpoint

## 待部署后完成
- [ ] 配置 Manus Heartbeat 定时任务（每小时同步一次）
