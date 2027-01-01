import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  age: integer().notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  number: varchar({ length: 20 }).unique(),
});

// Drizzle will create interface on its own no need o create manually

// for creating : includes id
export type User = typeof usersTable.$inferSelect;

// for updating excludes id
export type NewUser = typeof usersTable.$inferInsert;
