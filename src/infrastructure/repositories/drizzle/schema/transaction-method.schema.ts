import { boolean, char, pgTable, varchar } from "drizzle-orm/pg-core";

export const transactionMethodsTable = pgTable("transaction_methods", {
  id: char({ length: 32 }).primaryKey(),
  name: varchar({ length: 80 }).notNull(),
  isIncome: boolean().notNull(),
  isNegative: boolean().notNull(),
});
