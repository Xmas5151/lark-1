ALTER TABLE `users` ADD COLUMN `chineseName` varchar(100);
--> statement-breakpoint
ALTER TABLE `users` ADD COLUMN `subject` enum('liberal_arts','science');
--> statement-breakpoint
ALTER TABLE `users` ADD COLUMN `profileCompleted` int NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE `users` ADD COLUMN `crmVerified` int NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE `users` ADD COLUMN `profileCompletedAt` timestamp;
--> statement-breakpoint
ALTER TABLE `users` ADD COLUMN `crmCheckedAt` timestamp;
