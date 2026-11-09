import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, varchar } from "drizzle-orm/pg-core";
import { permissionsTable } from "./permission.schema";
import { employmentsTable } from "./employment.schema";

export const usersTable = pgTable("users", {
  id: char({ length: 32 }).primaryKey(),
  username: varchar({ length: 80 }).notNull(),
  document: varchar({ length: 14 }).notNull(),
  email: varchar({ length: 255 }).notNull(),
  telephone: varchar({ length: 20 }).notNull(),
  password: varchar({ length: 255 }).notNull(),
});

export const usersRelations = () => defineRelations(
  { usersTable, permissionsTable, employmentsTable },
  (relation) => ({
    usersTable: {
      permissions: relation.many.permissionsTable({
        from: relation.usersTable.id,
        to: relation.permissionsTable.userForeignId,
      }),
      employments: relation.many.employmentsTable({
        from: relation.usersTable.id,
        to: relation.employmentsTable.userForeignId,
      }),
    },
  }),
);
