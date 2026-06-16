# Japan Study OS Web - 迁移 TODO

## 数据库 Schema
- [x] 迁移 writingSubmissions 表
- [x] 迁移 interviewBookings 表
- [x] 迁移 studentSchools 表
- [x] 迁移 checklistProgress 表
- [x] 迁移 adminAccounts 表
- [x] 执行 SQL 建表

## 共享数据
- [x] 迁移 shared/const.ts（全局常量）
- [x] 迁移 shared/types.ts（类型定义）
- [x] 迁移 client/src/data/universities.ts（328所院校数据）
- [x] 迁移 client/src/data/admissionSchedule.ts（出愿时间表数据）

## 后端
- [x] 迁移 server/db.ts（全部查询函数）
- [x] 迁移 server/routers.ts（全部接口）
- [x] 添加 /api/upload-payment 上传接口

## 前端页面
- [x] 全局样式（index.css）与字体
- [x] App.tsx 路由配置
- [x] 首页 (Home.tsx) - 品牌介绍、服务入口、响应式导航、Footer
- [x] 院校库 (Universities.tsx) - 328所大学搜索与筛选
- [x] 出愿时间表 (Schedule.tsx) - 卡片式布局、筛选栏
- [x] 志望理由书修改服务页 (WritingService.tsx)
- [x] 面试辅导预约页 (InterviewService.tsx)
- [x] 我的服务页 (MyServices.tsx)
- [x] 管理员登录页 (AdminLogin.tsx)
- [x] 管理员后台 (AdminDashboard.tsx)

## 文案修改（用户需求）
- [x] 志望理由书提交成功弹窗：将"老师"改为"文书团队"
- [x] 普通修改：提示 7 个工作日内交付，具体进度在学员页面查询
- [x] 加急修改：提示 3 个工作日内交付，具体进度在学员页面查询
- [x] 服务规则弹窗重要提示：区分普通/加急交付时间
- [x] 联系销售老师付款 → 联系客服付款

## 验证与发布
- [x] 安装额外依赖（bcryptjs, multer, jose 等）
- [x] TypeScript 类型检查（0 errors）
- [x] 修复 keyword 关键词过滤（writing/interview 列表接口）
- [x] 保存 Checkpoint

## 加急修改交互流程重设计（用户需求）
- [x] 加急修改卡片默认灰色，仅显示加急服务规则，不可直接点击选中
- [x] 点击加急卡片弹出"加急缴费说明"弹窗（含缴费方式说明 + 截图上传）
- [x] 上传付款截图成功后，加急修改卡片变为可选激活状态
- [x] 激活后才可填写志望理由书内容并提交
- [x] 截图上传区域从表单中移除，整合到弹窗内
