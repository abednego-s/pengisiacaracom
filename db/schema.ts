import { relations } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const usersTable = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  role: text("role", {
    enum: ["client", "talent", "admin"],
  }).notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  passwordHash: text("password_hash").notNull(),
  avatarUrl: text("avatar_url"),
  isVerified: integer("is_verified", { mode: "boolean" })
    .notNull()
    .default(false),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

export const talentsTable = sqliteTable("talents", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id")
    .notNull()
    .unique()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  headline: text("headline"),
  bio: text("bio"),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
});

export const usersRelations = relations(usersTable, ({ one }) => ({
  talentProfile: one(talentsTable),
}));

export const talentsRelations = relations(talentsTable, ({ one }) => ({
  user: one(usersTable, {
    fields: [talentsTable.userId],
    references: [usersTable.id],
  }),
}));

export type InsertUser = typeof usersTable.$inferInsert;
export type SelectUser = typeof usersTable.$inferSelect;
export type InsertTalent = typeof talentsTable.$inferInsert;
export type SelectTalent = typeof talentsTable.$inferSelect;
