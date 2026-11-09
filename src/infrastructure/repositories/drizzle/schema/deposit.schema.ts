import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, varchar } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";

export const depositsTable = pgTable("deposits", {
  id: char({ length: 32 }).primaryKey(),
  name: varchar({ length: 100 }).notNull(),
  branchForeignId: char({ length: 32 })
    .notNull()
    .references(() => branchesTable.id),
});

export const depositsRelations = () => defineRelations(
  { depositsTable, branchesTable },
  (relation) => ({
    depositsTable: {
      branch: relation.one.branchesTable({
        from: relation.depositsTable.branchForeignId,
        to: relation.branchesTable.id,
      }),
    },
  }),
);
