import { boolean, char, pgTable, varchar } from "drizzle-orm/pg-core";

export const productTypesTable = pgTable("product_types", {
  id: char({ length: 32 }).primaryKey(),
  type: varchar({ length: 80 }).notNull(),
  isSalable: boolean().notNull(),
});
