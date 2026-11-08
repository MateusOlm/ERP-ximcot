import { char, pgTable, real } from "drizzle-orm/pg-core";

export const taxsTable = pgTable("taxs", {
  id: char({ length: 32 }).primaryKey(),
  aliquotaIcms: real().notNull(),
  aliquotaIpi: real().notNull(),
  productOrigin: char({ length: 1 }).notNull(),
  taxConfiguration: char({ length: 2 }).notNull(),
});
