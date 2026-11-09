import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, varchar } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";

export const companiesTable = pgTable("companies", {
  id: char({ length: 32 }).primaryKey(),
  name: varchar({ length: 150 }).notNull(),
  root: varchar({ length: 14 }).notNull(),
});

export const companiesRelations = () => defineRelations(
  { companiesTable, branchesTable },
  (relation) => ({
    companiesTable: {
      branchs: relation.many.branchesTable({
        from: relation.companiesTable.id,
        to: relation.branchesTable.companyForeignId,
      }),
    },
  }),
);
