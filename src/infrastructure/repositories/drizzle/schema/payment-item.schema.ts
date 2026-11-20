import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, pgTable, real, varchar } from "drizzle-orm/pg-core";
import { paymentMethodsTable } from "./payment-method.schema";
import { paymentsTable } from "./payment.schema";

export const paymentItemsTable = pgTable("payment_items", {
  id: char({ length: 36 }).primaryKey(),
  paymentForeignId: char({ length: 36 })
    .notNull()
    .references(() => paymentsTable.id),
  paymentDate: varchar({ length: 30 }).notNull(),
  installmentPrice: real().notNull(),
  isPaid: varchar({ length: 20 }).notNull(),
  paymentMethodForeignId: char({ length: 36 })
    .notNull()
    .references(() => paymentMethodsTable.id),
});

export const paymentItemsRelations = () => defineRelations(
  { paymentItemsTable, paymentsTable, paymentMethodsTable },
  (relation) => ({
    paymentItemsTable: {
      payment: relation.one.paymentsTable({
        from: relation.paymentItemsTable.paymentForeignId,
        to: relation.paymentsTable.id,
      }),
      paymentMethod: relation.one.paymentMethodsTable({
        from: relation.paymentItemsTable.paymentMethodForeignId,
        to: relation.paymentMethodsTable.id,
      }),
    },
  }),
);
