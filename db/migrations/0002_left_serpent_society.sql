PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_talents` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`user_id` text NOT NULL,
	`headline` text(160),
	`bio` text,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_talents`("id", "user_id", "headline", "bio") SELECT "id", "user_id", "headline", "bio" FROM `talents`;--> statement-breakpoint
DROP TABLE `talents`;--> statement-breakpoint
ALTER TABLE `__new_talents` RENAME TO `talents`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `talents_user_id_unique` ON `talents` (`user_id`);