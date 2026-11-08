import { boolean, char, pgTable, varchar } from "drizzle-orm/pg-core";

export const sellersTable = pgTable("sellers", {
  id: char({ length: 32 }).primaryKey(),
  name: varchar({ length: 150 }).notNull(),
  document: varchar({ length: 14 }).notNull(),
  email: varchar({ length: 255 }),
  telephone: varchar({ length: 20 }),
  isEnable: boolean().notNull(),
});
