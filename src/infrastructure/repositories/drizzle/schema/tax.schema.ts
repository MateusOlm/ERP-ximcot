import { char, pgTable, real } from "drizzle-orm/pg-core";
import { productsTable } from "./product.schema";

export const taxsTable = pgTable("taxs", {
  id: char({ length: 36 }).primaryKey(),
  aliquotaIcms: real().notNull(),
  aliquotaIpi: real().notNull(),
  productOrigin: char({ length: 1 }).notNull(),
  taxConfiguration: char({ length: 2 }).notNull(),
  productForeignId: char({ length: 36 })
    .notNull()
    .unique()
    .references(() => productsTable.id),
});
