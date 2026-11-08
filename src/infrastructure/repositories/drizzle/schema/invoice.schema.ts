import { defineRelations } from "drizzle-orm";
import { char, integer, pgTable, varchar } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";
import { operationsTable } from "./operation.schema";
import { partnersTable } from "./partner.schema";
import { ordersTable } from "./order.schema";
import { paymentsTable } from "./payment.schema";

export const invoicesTable = pgTable("invoices", {
  id: char({ length: 32 }).primaryKey(),
  invoiceNumber: integer().notNull(),
  freight_type: varchar({ length: 30 }).notNull(),
  orderForeignId: char({length: 32}).references(() => ordersTable.id),
  operationForeignId: char({ length: 32 })
    .notNull()
    .references(() => operationsTable.id),
  partnerForeignId: char({ length: 32 })
    .notNull()
    .references(() => partnersTable.id),
  transporterForeignId: char({ length: 32 })
    .notNull()
    .references(() => partnersTable.id),
  branchForeignId: char({ length: 32 })
    .notNull()
    .references(() => branchesTable.id),
});

export const invoicesRelations = defineRelations(
  { invoicesTable, ordersTable, operationsTable, partnersTable, paymentsTable, branchesTable },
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
        from: relation.paymentsTable.invoiceForeignId,
        to: relation.invoicesTable.id,
      }),
      branch: relation.one.branchesTable({
        from: relation.invoicesTable.branchForeignId,
        to: relation.branchesTable.id,
      }),
    },
  }),
);
