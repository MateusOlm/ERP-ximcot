import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, integer, pgTable, real } from "drizzle-orm/pg-core";
import { ordersTable } from "./order.schema";
import { productsTable } from "./product.schema";

export const orderItemsTable = pgTable("order_items", {
  id: char({ length: 32 }).primaryKey(),
  orderForeignId: char({ length: 32 })
    .notNull()
    .references(() => ordersTable.id),
  sellingPrice: real().notNull(),
  discount: real().notNull(),
  quantity: integer().notNull(),
  productForeignId: char({ length: 32 })
    .notNull()
    .references(() => productsTable.id),
});

export const orderItemsRelations = () => defineRelations(
  { orderItemsTable, ordersTable, productsTable },
  (relation) => ({
    orderItemsTable: {
      order: relation.one.ordersTable({
        from: relation.orderItemsTable.orderForeignId,
        to: relation.ordersTable.id,
      }),
      product: relation.one.productsTable({
        from: relation.orderItemsTable.productForeignId,
        to: relation.productsTable.id,
      }),
    },
  }),
);
