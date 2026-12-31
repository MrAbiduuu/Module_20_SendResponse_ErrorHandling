import { primaryKey } from "drizzle-orm/cockroach-core";
import { integer, pgTable } from "drizzle-orm/pg-core";
import { tagsTable } from "./tags";
import { todosTable } from "./todos";

export const todoTagsTable = pgTable(
  "tags",
  {
    todoId: integer("todo_id")
      .notNull()
      .references(() => todosTable.id, { onDelete: "cascade" }),

    tagId: integer("tag_id")
      .notNull()
      .references(() => tagsTable.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.todoId, t.tagId] })],
);

export type Tag = typeof todoTagsTable.$inferSelect;
export type NewTag = typeof todoTagsTable.$inferInsert;
