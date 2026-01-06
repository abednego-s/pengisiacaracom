CREATE TABLE `talents` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` integer NOT NULL,
	`headline` text(160),
	`bio` text,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `talents_user_id_unique` ON `talents` (`user_id`);--> statement-breakpoint
ALTER TABLE `account` ADD `role` text DEFAULT 'client' NOT NULL;