import { integer, pgTable, text, varchar } from "drizzle-orm/pg-core";
import { userTable } from "./users";

export const profilestable = pgTable("profiles", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .unique()
    .references(() => userTable.id, { onDelete: "cascade" }),

  bio: text(),
  avatarUrl: varchar("avatar_url", { length: 255 }),
});

export type Profile = typeof profilestable.$inferSelect;
export type NewProfile = typeof profilestable.$inferInsert;
