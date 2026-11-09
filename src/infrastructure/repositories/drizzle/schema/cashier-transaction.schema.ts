import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, real, varchar } from "drizzle-orm/pg-core";
import { transactionMethodsTable } from "./transaction-method.schema";
import { cashierSessionsTable } from "./cashier-session.schema";

export const cashierTransactionsTable = pgTable("cashier_transactions", {
  id: char({ length: 32 }).primaryKey(),
  instant: varchar({ length: 30 }).notNull(),
  value: real().notNull(),
  cashierSessionForeignId: char({ length: 32 }).references(
    () => cashierSessionsTable.id,
  ),
  transactionTypeForeignId: char({ length: 32 })
    .notNull()
    .references(() => transactionMethodsTable.id),
});

export const cashierTransactionsRelations = () => defineRelations(
  { cashierTransactionsTable, cashierSessionsTable, transactionMethodsTable },
  (relation) => ({
    cashierTransactionsTable: {
      cashierSession: relation.one.cashierSessionsTable({
        from: relation.cashierTransactionsTable.cashierSessionForeignId,
        to: relation.cashierSessionsTable.id,
      }),
      transactionType: relation.one.transactionMethodsTable({
        from: relation.cashierTransactionsTable.transactionTypeForeignId,
        to: relation.transactionMethodsTable.id,
      }),
    },
  }),
);
