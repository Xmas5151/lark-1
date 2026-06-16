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
CREATE TABLE `checklistProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`itemKey` varchar(100) NOT NULL,
	`checked` int NOT NULL DEFAULT 0,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `checklistProgress_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_checklist_item` UNIQUE(`wechat`,`university`,`faculty`,`itemKey`)
);
--> statement-breakpoint
CREATE TABLE `interviewBookings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`wechat` varchar(100) NOT NULL,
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
CREATE TABLE `studentSchools` (
	`id` int AUTO_INCREMENT NOT NULL,
	`wechat` varchar(100) NOT NULL,
	`name` varchar(100) NOT NULL,
	`university` varchar(200) NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`notes` text,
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
