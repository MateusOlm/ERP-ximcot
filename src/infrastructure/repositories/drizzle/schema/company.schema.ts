import { defineRelations } from "drizzle-orm";
import { char, pgTable, varchar } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";

export const companiesTable = pgTable("companies", {
  id: char({ length: 32 }).primaryKey(),
  name: varchar({ length: 150 }).notNull(),
  root: varchar({ length: 14 }).notNull(),
});

export const componiesRelations = defineRelations(
  { companiesTable, branchesTable },
  (relation) => ({
    companiesTable: {
      branchs: relation.many.branchesTable({
        from: relation.branchesTable.companyForeignId,
        to: relation.companiesTable.id,
      }),
    },
  }),
);
