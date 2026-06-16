CREATE TABLE `adminAccounts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`username` varchar(64) NOT NULL,
	`passwordHash` varchar(255) NOT NULL,
	`displayName` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`lastLoginAt` timestamp,
	CONSTRAINT `adminAccounts_id` PRIMARY KEY(`id`),
	CONSTRAINT `adminAccounts_username_unique` UNIQUE(`username`)
);
--> statement-breakpoint
CREATE TABLE `applicationPlans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userOpenId` varchar(64) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`dept` varchar(200),
	`tier` enum('reach','match','safety') NOT NULL,
	`source` enum('ai_recommend','manual') NOT NULL DEFAULT 'manual',
	`hasMotivationLetter` int NOT NULL DEFAULT 0,
	`hasInterview` int NOT NULL DEFAULT 0,
	`manualDeadlineDate` varchar(20),
	`manualInterviewDate` varchar(20),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `applicationPlans_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_plan_user_univ_faculty` UNIQUE(`userOpenId`,`university`,`faculty`)
);
--> statement-breakpoint
CREATE TABLE `checklistProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`userOpenId` varchar(64),
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`itemKey` varchar(100) NOT NULL,
	`checked` int NOT NULL DEFAULT 0,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `checklistProgress_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_checklist_item` UNIQUE(`userOpenId`,`university`,`faculty`,`itemKey`)
);
--> statement-breakpoint
CREATE TABLE `ejuScores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userOpenId` varchar(64) NOT NULL,
	`subject` enum('liberal_arts','science') NOT NULL,
	`jpTarget` int,
	`jpScore` int,
	`socialTarget` int,
	`socialScore` int,
	`math1Target` int,
	`math1Score` int,
	`scienceSubject1` enum('physics','chemistry','biology'),
	`scienceSubject2` enum('physics','chemistry','biology'),
	`science1Target` int,
	`science1Score` int,
	`science2Target` int,
	`science2Score` int,
	`math2Target` int,
	`math2Score` int,
	`englishType` varchar(20),
	`englishTarget` int,
	`englishScore` int,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `ejuScores_id` PRIMARY KEY(`id`),
	CONSTRAINT `ejuScores_userOpenId_unique` UNIQUE(`userOpenId`)
);
--> statement-breakpoint
CREATE TABLE `interviewBookings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`userOpenId` varchar(64),
	`phone` varchar(30) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`interviewDate` varchar(50) NOT NULL,
	`coachingDate` varchar(50) NOT NULL,
	`serviceType` varchar(50) NOT NULL,
	`scriptContent` text,
	`notes` text,
	`interviewMode` varchar(20) NOT NULL DEFAULT 'online',
	`availableTimes` text,
	`larkMeetingUrl` text,
	`isPaid` int NOT NULL DEFAULT 0,
	`status` enum('pending','reviewing','done') NOT NULL DEFAULT 'pending',
	`adminNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `interviewBookings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lark_admission_schedules` (
	`id` int AUTO_INCREMENT NOT NULL,
	`subject` enum('liberal_arts','science') NOT NULL,
	`lark_record_id` varchar(128) NOT NULL,
	`university` varchar(200) NOT NULL,
	`university_base` varchar(200),
	`faculty` varchar(200) NOT NULL,
	`dept` varchar(200),
	`type` enum('国立','公立','私立') NOT NULL DEFAULT '私立',
	`region` varchar(40) NOT NULL DEFAULT '关东',
	`tier` enum('顶尖','高等级','中位校','保底校') NOT NULL DEFAULT '中位校',
	`application_start_online` varchar(50),
	`application_end_online` varchar(50),
	`application_start_doc` varchar(50),
	`application_end_doc` varchar(50),
	`exam_date` varchar(50),
	`interview_date` varchar(50),
	`result_date` varchar(50),
	`recruitment_url` text,
	`recruitment_year` varchar(50),
	`published` int NOT NULL DEFAULT 1,
	`last_synced_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lark_admission_schedules_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_lark_admission_schedules_record` UNIQUE(`subject`,`lark_record_id`)
);
--> statement-breakpoint
CREATE TABLE `lark_sync_config` (
	`id` int AUTO_INCREMENT NOT NULL,
	`cron_task_uid` varchar(128),
	`cron_expression` varchar(100) DEFAULT '0 */30 * * * *',
	`enabled` int NOT NULL DEFAULT 0,
	`last_auto_synced_at` timestamp,
	`last_sync_result` text,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lark_sync_config_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `lark_universities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`subject` enum('liberal_arts','science') NOT NULL,
	`lark_record_id` varchar(128) NOT NULL,
	`university_name` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`dept` varchar(200),
	`type` enum('国立','公立','私立') NOT NULL DEFAULT '私立',
	`region` varchar(40) NOT NULL DEFAULT '关东',
	`tier` enum('顶尖','高等级','中位校','保底校') NOT NULL DEFAULT '中位校',
	`tier_raw` varchar(100),
	`batch` varchar(100),
	`exam_type` text,
	`eju_japanese` text,
	`eju_math` text,
	`eju_social` text,
	`eju_sessions` text,
	`english_req` text,
	`motivation_letter` text,
	`score_min` int,
	`score_mid` int,
	`jp_min` int,
	`jp_mid` int,
	`notes` text,
	`published` int NOT NULL DEFAULT 1,
	`last_synced_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `lark_universities_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_lark_universities_record` UNIQUE(`subject`,`lark_record_id`)
);
--> statement-breakpoint
CREATE TABLE `studentSchools` (
	`id` int AUTO_INCREMENT NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`userOpenId` varchar(64),
	`name` varchar(100) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`notes` text,
	`manualDeadlineDate` text,
	`manualInterviewDate` text,
	`reminderEnabled` int NOT NULL DEFAULT 0,
	`reminderTaskUid` varchar(65),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `studentSchools_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `writingSubmissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`userOpenId` varchar(64),
	`phone` varchar(30) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`serviceType` varchar(20) NOT NULL DEFAULT 'normal',
	`deadline` varchar(50) NOT NULL,
	`essayContent` text NOT NULL,
	`notes` text,
	`isPaid` int NOT NULL DEFAULT 0,
	`paymentScreenshotUrl` text,
	`paymentStatus` enum('unpaid','pending_review','approved','rejected') NOT NULL DEFAULT 'unpaid',
	`deliveryStatus` enum('pending_payment','pending_review','approved','in_progress','delivered') NOT NULL DEFAULT 'in_progress',
	`status` enum('pending','reviewing','done') NOT NULL DEFAULT 'pending',
	`adminNotes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `writingSubmissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `chineseName` varchar(100);--> statement-breakpoint
ALTER TABLE `users` ADD `subject` enum('liberal_arts','science');--> statement-breakpoint
ALTER TABLE `users` ADD `profileCompleted` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `crmVerified` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `profileCompletedAt` timestamp;--> statement-breakpoint
ALTER TABLE `users` ADD `crmCheckedAt` timestamp;