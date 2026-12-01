import { defineRelationsPart as defineRelations } from "drizzle-orm";
import { char, integer, pgTable } from "drizzle-orm/pg-core";
import { branchesTable } from "./branch.schema";
import { invoicesTable } from "./invoice.schema";
import { operationsTable } from "./operation.schema";
import { partnersTable } from "./partner.schema";
import { sellersTable } from "./seller.schema";
import { orderItemsTable } from "./order-item.schema";
import { depositsTable } from "./deposit.schema";

export const ordersTable = pgTable("orders", {
  id: char({ length: 36 }).primaryKey(),
  orderNumber: integer().notNull(),
  sellerForeignId: char({ length: 36 })
    .notNull()
    .references(() => sellersTable.id),
  clientForeignId: char({ length: 36 })
    .notNull()
    .references(() => partnersTable.id),
  operationForeignId: char({ length: 36 })
    .notNull()
    .references(() => operationsTable.id),
  depositForeignId: char({ length: 36 })
    .notNull()
    .references(() => depositsTable.id),
  branchForeignId: char({ length: 36 })
    .notNull()
    .references(() => branchesTable.id),
});

export const ordersRelations = () => defineRelations(
  {
    ordersTable,
    invoicesTable,
    sellersTable,
    partnersTable,
    operationsTable,
    depositsTable,
    branchesTable,
    orderItemsTable,
  },
  (relation) => ({
    ordersTable: {
      seller: relation.one.sellersTable({
        from: relation.ordersTable.sellerForeignId,
        to: relation.sellersTable.id,
      }),
      client: relation.one.partnersTable({
        from: relation.ordersTable.clientForeignId,
        to: relation.partnersTable.id,
      }),
      operation: relation.one.operationsTable({
        from: relation.ordersTable.operationForeignId,
        to: relation.operationsTable.id,
      }),
      deposit: relation.one.depositsTable({
        from: relation.ordersTable.depositForeignId,
        to: relation.depositsTable.id,
      }),
      branch: relation.one.branchesTable({
        from: relation.ordersTable.branchForeignId,
        to: relation.branchesTable.id,
      }),
      invoice: relation.one.invoicesTable({
        from: relation.ordersTable.id,
        to: relation.invoicesTable.orderForeignId,
      }),
      orderItems: relation.many.orderItemsTable({
        from: relation.ordersTable.id,
        to: relation.orderItemsTable.orderForeignId,
      }),
    },
  }),
);
