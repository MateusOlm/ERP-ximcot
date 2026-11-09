import { drizzle } from "drizzle-orm/node-postgres";
import { defineRelationsPart } from "drizzle-orm";
import { productsRelations, productsTable } from "./schema/product.schema";
import { invoicesRelations, invoicesTable } from "./schema/invoice.schema";
import { ordersRelations, ordersTable } from "./schema/order.schema";
import { branchesRelations, branchesTable } from "./schema/branch.schema";
import { usersRelations, usersTable } from "./schema/user.schema";
import {
  cashierSessionsRelations,
  cashierSessionsTable,
} from "./schema/cashier-session.schema";
import {
  cashierTransactionsRelations,
  cashierTransactionsTable,
} from "./schema/cashier-transaction.schema";
import { paymentItemsRelations, paymentItemsTable } from "./schema/payment-item.schema";
import { paymentsRelations, paymentsTable } from "./schema/payment.schema";
import { partnerItemsRelations, partnerItemsTable } from "./schema/partner-item.schema";
import { partnersRelations, partnersTable } from "./schema/partner.schema";
import { permissionsRelations, permissionsTable } from "./schema/permission.schema";
import { companiesRelations, companiesTable } from "./schema/company.schema";
import { bankAccountsRelations, bankAccountsTable } from "./schema/bank-account.schema";
import { depositsRelations, depositsTable } from "./schema/deposit.schema";
import { employmentsRelations, employmentsTable } from "./schema/employment.schema";
import { invoiceItemsRelations, invoiceItemsTable } from "./schema/invoice-item.schema";
import {
  invoicePartnersRelations,
  invoicePartnersTable,
} from "./schema/invoice-partners.schema";
import { orderItemsRelations, orderItemsTable } from "./schema/order-item.schema";
import { modulesTable } from "./schema/module.schema";
import { operationsTable } from "./schema/operation.schema";
import { partnerTypesTable } from "./schema/partner-type.schema";
import { paymentMethodsTable } from "./schema/payment-method.schema";
import { permissionMethodsTable } from "./schema/permission-method.schema";
import { productTypesTable } from "./schema/product-type.schema";
import { sellersTable } from "./schema/seller.schema";
import { taxsTable } from "./schema/tax.schema";
import { transactionMethodsTable } from "./schema/transaction-method.schema";

const tables = defineRelationsPart({
  bankAccountsTable,
  branchesTable,
  cashierSessionsTable,
  cashierTransactionsTable,
  companiesTable,
  depositsTable,
  employmentsTable,
  invoiceItemsTable,
  invoicePartnersTable,
  invoicesTable,
  modulesTable,
  operationsTable,
  orderItemsTable,
  ordersTable,
  partnerItemsTable,
  partnerTypesTable,
  partnersTable,
  paymentItemsTable,
  paymentMethodsTable,
  paymentsTable,
  permissionMethodsTable,
  permissionsTable,
  productTypesTable,
  productsTable,
  sellersTable,
  taxsTable,
  transactionMethodsTable,
  usersTable,
});

const relations = {
  ...tables,
  ...productsRelations(),
  ...invoicesRelations(),
  ...ordersRelations(),
  ...branchesRelations(),
  ...usersRelations(),
  ...cashierSessionsRelations(),
  ...cashierTransactionsRelations(),
  ...paymentItemsRelations(),
  ...paymentsRelations(),
  ...partnerItemsRelations(),
  ...partnersRelations(),
  ...permissionsRelations(),
  ...companiesRelations(),
  ...bankAccountsRelations(),
  ...depositsRelations(),
  ...employmentsRelations(),
  ...invoiceItemsRelations(),
  ...invoicePartnersRelations(),
  ...orderItemsRelations(),
};

export const drizzleDB = drizzle(process.env.DATABASE_URL!, { relations });

export type DrizzleDB = typeof drizzleDB;
