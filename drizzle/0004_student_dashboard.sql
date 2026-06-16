-- 学习进度：EJU 各科目标分与实际得分
CREATE TABLE `ejuScores` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userOpenId` varchar(64) NOT NULL,
  `subject` enum('liberal_arts','science') NOT NULL,
  -- 文科科目
  `jpTarget` int DEFAULT NULL,
  `jpScore` int DEFAULT NULL,
  `socialTarget` int DEFAULT NULL,
  `socialScore` int DEFAULT NULL,
  `math1Target` int DEFAULT NULL,
  `math1Score` int DEFAULT NULL,
  -- 理科科目
  `scienceSubject1` enum('physics','chemistry','biology') DEFAULT NULL,
  `scienceSubject2` enum('physics','chemistry','biology') DEFAULT NULL,
  `science1Target` int DEFAULT NULL,
  `science1Score` int DEFAULT NULL,
  `science2Target` int DEFAULT NULL,
  `science2Score` int DEFAULT NULL,
  `math2Target` int DEFAULT NULL,
  `math2Score` int DEFAULT NULL,
  -- 通用
  `englishType` varchar(20) DEFAULT NULL,
  `englishTarget` int DEFAULT NULL,
  `englishScore` int DEFAULT NULL,
  `updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `ejuScores_id` PRIMARY KEY(`id`),
  CONSTRAINT `uq_eju_user` UNIQUE(`userOpenId`)
);
--> statement-breakpoint
-- 报考计划：学员选择的院校（AI推荐+自选合计≤10所）
CREATE TABLE `applicationPlans` (
  `id` int AUTO_INCREMENT NOT NULL,
  `userOpenId` varchar(64) NOT NULL,
  `university` varchar(200) NOT NULL,
  `faculty` varchar(200) NOT NULL,
  `dept` varchar(200) DEFAULT NULL,
  `tier` enum('reach','match','safety') NOT NULL,
  `source` enum('ai_recommend','manual') NOT NULL DEFAULT 'manual',
  `hasMotivationLetter` int NOT NULL DEFAULT 0,
  `hasInterview` int NOT NULL DEFAULT 0,
  `notes` text,
  `createdAt` timestamp NOT NULL DEFAULT (now()),
  CONSTRAINT `applicationPlans_id` PRIMARY KEY(`id`),
  CONSTRAINT `uq_plan_user_univ_faculty` UNIQUE(`userOpenId`, `university`, `faculty`)
);
--> statement-breakpoint
CREATE INDEX `idx_eju_user` ON `ejuScores` (`userOpenId`);
--> statement-breakpoint
CREATE INDEX `idx_plan_user` ON `applicationPlans` (`userOpenId`);
