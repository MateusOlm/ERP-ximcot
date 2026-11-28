import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, varchar } from "drizzle-orm/pg-core";
import { companiesTable } from "./company.schema";

export const branchesTable = pgTable("branches", {
  id: char({ length: 36 }).primaryKey(),
  name: varchar({ length: 150 }).notNull(),
  branchOrder: varchar({ length: 20 }).notNull(),
  document: varchar({ length: 14 }),
  companyForeignId: char({ length: 36 })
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
