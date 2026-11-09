import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable } from "drizzle-orm/pg-core";
import { invoicesTable } from "./invoice.schema";
import { partnersTable } from "./partner.schema";

export const invoicePartnersTable = pgTable("invoice_partners", {
  id: char({ length: 32 }).primaryKey(),
  inoviceForeignId: char({ length: 32 })
    .notNull()
    .references(() => invoicesTable.id),
  partnerForeignId: char({ length: 32 })
    .notNull()
    .references(() => partnersTable.id),
});

export const invoicePartnersRelations = () => defineRelations(
  { invoicePartnersTable, invoicesTable, partnersTable },
  (relation) => ({
    invoicePartnersTable: {
      invoice: relation.one.invoicesTable({
        from: relation.invoicePartnersTable.inoviceForeignId,
        to: relation.invoicesTable.id,
      }),
      partner: relation.one.partnersTable({
        from: relation.invoicePartnersTable.partnerForeignId,
        to: relation.partnersTable.id,
      }),
    },
  }),
);
