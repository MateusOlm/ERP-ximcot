import { char, pgTable, varchar } from "drizzle-orm/pg-core";

export const modulesTable = pgTable("modules", {
  id: char({ length: 32 }).primaryKey(),
  applicationModule: varchar({ length: 100 }).notNull(),
});
