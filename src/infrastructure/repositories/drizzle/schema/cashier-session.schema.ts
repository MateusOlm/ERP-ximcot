import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, real, varchar } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";
import { usersTable } from "./user.schema";
import { cashierTransactionsTable } from "./cashier-transaction.schema";
import { paymentsTable } from "./payment.schema";

export const cashierSessionsTable = pgTable("cashier_sessions", {
  id: char({ length: 36 }).primaryKey(),
  openInstant: varchar({ length: 30 }).notNull(),
  closeInstant: varchar({ length: 30 }),
  money: real().notNull(),
  branchForeignId: char({ length: 36 })
    .notNull()
    .references(() => branchesTable.id),
  userForeignId: char({ length: 36 })
    .notNull()
    .references(() => usersTable.id),
});

export const cashierSessionsRelations = () => defineRelations(
  {
    cashierSessionsTable,
    branchesTable,
    usersTable,
    cashierTransactionsTable,
    paymentsTable,
  },
  (relation) => ({
    cashierSessionsTable: {
      branch: relation.one.branchesTable({
        from: relation.cashierSessionsTable.branchForeignId,
        to: relation.branchesTable.id,
      }),
      user: relation.one.usersTable({
        from: relation.cashierSessionsTable.userForeignId,
        to: relation.usersTable.id,
      }),
      cashierTransactions: relation.many.cashierTransactionsTable({
        from: relation.cashierSessionsTable.id,
        to: relation.cashierTransactionsTable.cashierSessionForeignId,
      }),
      payments: relation.many.paymentsTable({
        from: relation.cashierSessionsTable.id,
        to: relation.paymentsTable.cashierSessionForeignId,
      }),
    },
  }),
);
