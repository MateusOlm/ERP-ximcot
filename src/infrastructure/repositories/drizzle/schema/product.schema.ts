import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { boolean, char, pgTable, varchar } from "drizzle-orm/pg-core";
import { companiesTable } from "./company.schema";
import { partnersTable } from "./partner.schema";
import { productTypesTable } from "./product-type.schema";
import { taxsTable } from "./tax.schema";

export const productsTable = pgTable("products", {
  id: char({ length: 32 }).primaryKey(),
  code: varchar({ length: 51 }).notNull(),
  description: varchar({ length: 150 }).notNull(),
  manufactorCode: varchar({ length: 80 }).notNull(),
  brand: varchar({ length: 80 }),
  observation: varchar({ length: 255 }),
  ncm: char({ length: 8 }).notNull(),
  isEnable: boolean().notNull(),
  manufactorForeignId: char({ length: 32 })
    .notNull()
    .references(() => partnersTable.id),
  taxForeignId: char({ length: 32 })
    .notNull()
    .references(() => taxsTable.id),
  productTypeForeignId: char({ length: 32 })
    .notNull()
    .references(() => productTypesTable.id),
  companyForeignId: char({ length: 32 })
    .notNull()
    .references(() => companiesTable.id),
});

export const productsRelations = () => defineRelations(
  {
    productsTable,
    partnersTable,
    taxsTable,
    productTypesTable,
    companiesTable,
  },
  (relation) => ({
    productsTable: {
      manufactor: relation.one.partnersTable({
        from: relation.productsTable.manufactorForeignId,
        to: relation.partnersTable.id,
      }),
      tax: relation.one.taxsTable({
        from: relation.productsTable.taxForeignId,
        to: relation.taxsTable.id,
      }),
      productType: relation.one.productTypesTable({
        from: relation.productsTable.productTypeForeignId,
        to: relation.productTypesTable.id,
      }),
      company: relation.one.companiesTable({
        from: relation.productsTable.companyForeignId,
        to: relation.companiesTable.id,
      }),
    },
  }),
);
