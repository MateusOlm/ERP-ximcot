import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, varchar } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";

export const bankAccountsTable = pgTable("bank_accounts", {
  id: char({ length: 32 }).primaryKey(),
  bank: varchar({ length: 100 }).notNull(),
  branchForeignId: char({ length: 32 })
    .notNull()
    .references(() => branchesTable.id),
});

export const bankAccountsRelations = () => defineRelations(
  { bankAccountsTable, branchesTable },
  (relation) => ({
    bankAccountsTable: {
      branch: relation.one.branchesTable({
        from: relation.bankAccountsTable.branchForeignId,
        to: relation.branchesTable.id,
      }),
    },
  }),
);
