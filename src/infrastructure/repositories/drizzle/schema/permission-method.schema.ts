import { char, pgTable, varchar } from "drizzle-orm/pg-core";

export const permissionMethodsTable = pgTable("permission_methods", {
  id: char({ length: 36 }).primaryKey(),
  method: varchar({ length: 80 }).notNull(),
});
