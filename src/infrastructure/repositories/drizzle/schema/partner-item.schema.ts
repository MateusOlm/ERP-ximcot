import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable } from "drizzle-orm/pg-core";
import { partnerTypesTable } from "./partner-type.schema";
import { partnersTable } from "./partner.schema";

export const partnerItemsTable = pgTable("partner_items", {
  id: char({ length: 32 }).primaryKey(),
  partnerForeignId: char({ length: 32 })
    .notNull()
    .references(() => partnersTable.id),
  partnerTypeForeignId: char({ length: 32 })
    .notNull()
    .references(() => partnerTypesTable.id),
});

export const partnerItemsRelations = () => defineRelations(
  { partnerItemsTable, partnersTable, partnerTypesTable },
  (relation) => ({
    partnerItemsTable: {
      partner: relation.one.partnersTable({
        from: relation.partnerItemsTable.partnerForeignId,
        to: relation.partnersTable.id,
      }),
      partnerType: relation.one.partnerTypesTable({
        from: relation.partnerItemsTable.partnerTypeForeignId,
        to: relation.partnerTypesTable.id,
      }),
    },
  }),
);
