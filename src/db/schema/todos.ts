import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { userTable } from "./users";

export const priorityEnum = pgEnum("tod_priority", ["low", "medium", "high"]);

export const todosTable = pgTable("todos", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .references(() => userTable.id, { onDelete: "cascade" }),
  title: varchar({ length: 255 }).notNull(),
  discription: text(),
  isDone: boolean("is_done").notNull().default(false),
  priority: priorityEnum().notNull().default("medium"),
  dueDate: timestamp("due_date", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});
