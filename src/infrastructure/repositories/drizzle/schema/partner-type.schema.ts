import { char, pgTable, varchar } from "drizzle-orm/pg-core";

export const partnerTypesTable = pgTable("partner_types", {
  id: char({ length: 36 }).primaryKey(),
  name: varchar({ length: 80 }).notNull(),
});
