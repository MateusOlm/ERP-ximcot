import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { boolean, char, pgTable, primaryKey } from "drizzle-orm/pg-core";
import { modulesTable } from "./module.schema";
import { permissionMethodsTable } from "./permission-method.schema";
import { usersTable } from "./user.schema";

export const permissionsTable = pgTable(
  "permissions",
  {
    userForeignId: char({ length: 32 })
      .notNull()
      .references(() => usersTable.id),
    moduleForeignId: char({ length: 32 })
      .notNull()
      .references(() => modulesTable.id),
    permissionMethodForeignId: char({ length: 32 })
      .notNull()
      .references(() => permissionMethodsTable.id),
    isEnable: boolean().notNull(),
  },
  (table) => [
    primaryKey({
      columns: [
        table.userForeignId,
        table.moduleForeignId,
        table.permissionMethodForeignId,
      ],
    }),
  ],
);

export const permissionsRelations = () => defineRelations(
  { permissionsTable, usersTable, modulesTable, permissionMethodsTable },
  (relation) => ({
    permissionsTable: {
      user: relation.one.usersTable({
        from: relation.permissionsTable.userForeignId,
        to: relation.usersTable.id,
      }),
      module: relation.one.modulesTable({
        from: relation.permissionsTable.moduleForeignId,
        to: relation.modulesTable.id,
      }),
      permissionMethod: relation.one.permissionMethodsTable({
        from: relation.permissionsTable.permissionMethodForeignId,
        to: relation.permissionMethodsTable.id,
      }),
    },
  }),
);
