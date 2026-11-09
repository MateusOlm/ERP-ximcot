import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { boolean, char, pgTable, primaryKey } from "drizzle-orm/pg-core";
import { companiesTable } from "./company.schema";
import { usersTable } from "./user.schema";

export const employmentsTable = pgTable(
  "employments",
  {
    userForeignId: char({ length: 32 })
      .notNull()
      .references(() => usersTable.id),
    companyForeignId: char({ length: 32 })
      .notNull()
      .references(() => companiesTable.id),
    isEnable: boolean().notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.userForeignId, table.companyForeignId] }),
  ],
);

export const employmentsRelations = () => defineRelations(
  { employmentsTable, usersTable, companiesTable },
  (relation) => ({
    employmentsTable: {
      user: relation.one.usersTable({
        from: relation.employmentsTable.userForeignId,
        to: relation.usersTable.id,
      }),
      company: relation.one.companiesTable({
        from: relation.employmentsTable.companyForeignId,
        to: relation.companiesTable.id,
      }),
    },
  }),
);
