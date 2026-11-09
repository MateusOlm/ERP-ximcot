import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, real, varchar } from "drizzle-orm/pg-core";
import { bankAccountsTable } from "./bank-account.schema";
import { branchesTable } from "./branch.schema";
import { cashierSessionsTable } from "./cashier-session.schema";
import { invoicesTable } from "./invoice.schema";
import { paymentItemsTable } from "./payment-item.schema";

export const paymentsTable = pgTable("payments", {
  id: char({ length: 32 }).primaryKey(),
  instant: varchar({ length: 30 }).notNull(),
  totalValue: real().notNull(),
  cashierSessionForeignId: char({ length: 32 }).references(
    () => cashierSessionsTable.id,
  ),
  invoiceForeignId: char({ length: 32 })
    .notNull()
    .references(() => invoicesTable.id),
  bankAccountForeignId: char({ length: 32 })
    .notNull()
    .references(() => bankAccountsTable.id),
  branchForeignId: char({ length: 32 })
    .notNull()
    .references(() => branchesTable.id),
});

export const paymentsRelations = () => defineRelations(
  {
    paymentsTable,
    cashierSessionsTable,
    paymentItemsTable,
    invoicesTable,
    bankAccountsTable,
    branchesTable,
  },
  (relation) => ({
    paymentsTable: {
      cashierSession: relation.one.cashierSessionsTable({
        from: relation.paymentsTable.cashierSessionForeignId,
        to: relation.cashierSessionsTable.id,
      }),
      paymentItems: relation.many.paymentItemsTable({
        from: relation.paymentsTable.id,
        to: relation.paymentItemsTable.paymentForeignId,
      }),
      bankAccount: relation.one.bankAccountsTable({
        from: relation.paymentsTable.bankAccountForeignId,
        to: relation.bankAccountsTable.id,
      }),
      branch: relation.one.branchesTable({
        from: relation.paymentsTable.branchForeignId,
        to: relation.branchesTable.id,
      }),
    },
  }),
);
