import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, varchar } from "drizzle-orm/pg-core";
import { companiesTable } from "./company.schema";

export const branchesTable = pgTable("branches", {
  id: char({ length: 32 }).primaryKey(),
  name: varchar({ length: 150 }).notNull(),
  branchOrder: varchar({ length: 20 }).notNull(),
  companyForeignId: char({ length: 32 })
    .notNull()
    .references(() => companiesTable.id),
});

export const branchesRelations = () => defineRelations(
  { branchesTable, companiesTable },
  (relation) => ({
    branchesTable: {
      company: relation.one.companiesTable({
        from: relation.branchesTable.companyForeignId,
        to: relation.companiesTable.id,
      }),
    },
  }),
);
