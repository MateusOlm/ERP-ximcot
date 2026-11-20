import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { boolean, char, pgTable, primaryKey } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";
import { usersTable } from "./user.schema";

export const employmentsTable = pgTable(
  "employments",
  {
    userForeignId: char({ length: 36 })
      .notNull()
      .references(() => usersTable.id),
    branchForeignId: char({ length: 36 })
      .notNull()
      .references(() => branchesTable.id),
    isEnable: boolean().notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.userForeignId, table.branchForeignId] }),
  ],
);

export const employmentsRelations = () => defineRelations(
  { employmentsTable, usersTable, branchesTable },
  (relation) => ({
    employmentsTable: {
      user: relation.one.usersTable({
        from: relation.employmentsTable.userForeignId,
        to: relation.usersTable.id,
      }),
      branch: relation.one.branchesTable({
        from: relation.employmentsTable.branchForeignId,
        to: relation.branchesTable.id,
      }),
    },
  }),
);
