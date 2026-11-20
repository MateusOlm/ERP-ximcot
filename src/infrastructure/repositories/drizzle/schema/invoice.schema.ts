import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, integer, pgTable, varchar } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";
import { operationsTable } from "./operation.schema";
import { partnersTable } from "./partner.schema";
import { ordersTable } from "./order.schema";
import { paymentsTable } from "./payment.schema";
import { invoiceItemsTable } from "./invoice-item.schema";

export const invoicesTable = pgTable("invoices", {
  id: char({ length: 36 }).primaryKey(),
  invoiceNumber: integer().notNull(),
  freight_type: varchar({ length: 30 }).notNull(),
  orderForeignId: char({length: 36}).references(() => ordersTable.id),
  operationForeignId: char({ length: 36 })
    .notNull()
    .references(() => operationsTable.id),
  partnerForeignId: char({ length: 36 })
    .notNull()
    .references(() => partnersTable.id),
  transporterForeignId: char({ length: 36 })
    .notNull()
    .references(() => partnersTable.id),
  branchForeignId: char({ length: 36 })
    .notNull()
    .references(() => branchesTable.id),
});

export const invoicesRelations = () => defineRelations(
  {
    invoicesTable,
    ordersTable,
    operationsTable,
    partnersTable,
    paymentsTable,
    branchesTable,
    invoiceItemsTable,
  },
  (relation) => ({
    invoicesTable: {
      order: relation.one.ordersTable({
        from: relation.invoicesTable.orderForeignId,
        to: relation.ordersTable.id,
      }),
      operation: relation.one.operationsTable({
        from: relation.invoicesTable.operationForeignId,
        to: relation.operationsTable.id,
      }),
      partner: relation.one.partnersTable({
        from: relation.invoicesTable.partnerForeignId,
        to: relation.partnersTable.id,
        alias: "invoicePartner",
      }),
      transporter: relation.one.partnersTable({
        from: relation.invoicesTable.transporterForeignId,
        to: relation.partnersTable.id,
        alias: "invoiceTransporter",
      }),
      payment: relation.one.paymentsTable({
        from: relation.invoicesTable.id,
        to: relation.paymentsTable.invoiceForeignId,
      }),
      branch: relation.one.branchesTable({
        from: relation.invoicesTable.branchForeignId,
        to: relation.branchesTable.id,
      }),
      invoiceItems: relation.many.invoiceItemsTable({
        from: relation.invoicesTable.id,
        to: relation.invoiceItemsTable.invoiceForeignId,
      }),
    },
  }),
);
