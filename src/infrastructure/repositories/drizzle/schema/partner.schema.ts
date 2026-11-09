import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { boolean, char, pgTable, varchar } from "drizzle-orm/pg-core";
import { partnerItemsTable } from "./partner-item.schema";

export const partnersTable = pgTable("partners", {
  id: char({ length: 32 }).primaryKey(),
  name: varchar({ length: 150 }).notNull(),
  companyName: varchar({ length: 150 }).notNull(),
  document: varchar({ length: 14 }).notNull(),
  email: varchar({ length: 255 }),
  telephone: varchar({ length: 20 }),
  cepCode: char({ length: 8 }).notNull(),
  street: varchar({ length: 150 }).notNull(),
  homeNumber: varchar({ length: 20 }).notNull(),
  state: char({ length: 2 }).notNull(),
  city: varchar({ length: 100 }).notNull(),
  neighborhood: varchar({ length: 100 }).notNull(),
  addressComplementInfo: varchar({ length: 255 }),
  additionalAddressInfo: varchar({ length: 255 }),
  isEnable: boolean().notNull(),
});

export const partnersRelations = () => defineRelations(
  { partnersTable, partnerItemsTable },
  (relation) => ({
    partnersTable: {
      partnerItems: relation.many.partnerItemsTable({
        from: relation.partnersTable.id,
        to: relation.partnerItemsTable.partnerForeignId,
      }),
    },
  }),
);
