ALTER TABLE `writingSubmissions` ADD COLUMN `userOpenId` varchar(64);
--> statement-breakpoint
ALTER TABLE `interviewBookings` ADD COLUMN `userOpenId` varchar(64);
--> statement-breakpoint
ALTER TABLE `studentSchools` ADD COLUMN `userOpenId` varchar(64);
--> statement-breakpoint
ALTER TABLE `checklistProgress` ADD COLUMN `userOpenId` varchar(64);
--> statement-breakpoint
ALTER TABLE `checklistProgress` DROP INDEX `uq_checklist_item`;
--> statement-breakpoint
CREATE UNIQUE INDEX `uq_checklist_item` ON `checklistProgress` (`userOpenId`,`university`,`faculty`,`itemKey`);
--> statement-breakpoint
CREATE INDEX `idx_writing_user_open_id` ON `writingSubmissions` (`userOpenId`);
--> statement-breakpoint
CREATE INDEX `idx_interview_user_open_id` ON `interviewBookings` (`userOpenId`);
--> statement-breakpoint
CREATE INDEX `idx_student_schools_user_open_id` ON `studentSchools` (`userOpenId`);
