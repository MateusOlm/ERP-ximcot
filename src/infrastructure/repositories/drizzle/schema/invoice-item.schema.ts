import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, integer, pgTable, real } from "drizzle-orm/pg-core";
import { depositsTable } from "./deposit.schema";
import { invoicesTable } from "./invoice.schema";
import { productsTable } from "./product.schema";

export const invoiceItemsTable = pgTable("invoice_items", {
  id: char({ length: 36 }).primaryKey(),
  invoiceForeignId: char({ length: 36 })
    .notNull()
    .references(() => invoicesTable.id),
  quantity: integer().notNull(),
  unitPrice: real().notNull(),
  icms: real().notNull(),
  ipi: real().notNull(),
  depositForeignId: char({ length: 36 })
    .notNull()
    .references(() => depositsTable.id),
  productForeignId: char({ length: 36 })
    .notNull()
    .references(() => productsTable.id),
});

export const invoiceItemsRelations = () => defineRelations(
  { invoiceItemsTable, invoicesTable, depositsTable, productsTable },
  (relation) => ({
    invoiceItemsTable: {
      invoice: relation.one.invoicesTable({
        from: relation.invoiceItemsTable.invoiceForeignId,
        to: relation.invoicesTable.id,
      }),
      deposit: relation.one.depositsTable({
        from: relation.invoiceItemsTable.depositForeignId,
        to: relation.depositsTable.id,
      }),
      product: relation.one.productsTable({
        from: relation.invoiceItemsTable.productForeignId,
        to: relation.productsTable.id,
      }),
    },
  }),
);
