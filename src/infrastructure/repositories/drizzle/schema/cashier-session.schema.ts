import { defineRelations } from "drizzle-orm";
import { char, pgTable, real, varchar } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";
import { usersTable } from "./user.schema";
import { cashierTransactionsTable } from "./cashier-transaction.schema";

export const cashierSessionsTable = pgTable("cashier_sessions", {
  id: char({ length: 32 }).primaryKey(),
  openInstant: varchar({ length: 30 }).notNull(),
  closeInstant: varchar({ length: 30 }),
  money: real().notNull(),
  branchForeignId: char({ length: 32 })
    .notNull()
    .references(() => branchesTable.id),
  userForeignId: char({ length: 32 })
    .notNull()
    .references(() => usersTable.id),
});

export const cashierSessionsRelations = defineRelations(
  { cashierSessionsTable, branchesTable, usersTable, cashierTransactionsTable },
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
      cashierTransctions: relation.many.cashierTransactionsTable({
        from: relation.cashierTransactionsTable.cashierSessionForeignId,
        to: relation.cashierSessionsTable.id,
      })
    },
  }),
);
