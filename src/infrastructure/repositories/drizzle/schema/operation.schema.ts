import { boolean, char, pgTable, varchar } from "drizzle-orm/pg-core";

export const operationsTable = pgTable("operations", {
  id: char({ length: 32 }).primaryKey(),
  name: varchar({ length: 100 }).notNull(),
  isInput: boolean().notNull(),
});
