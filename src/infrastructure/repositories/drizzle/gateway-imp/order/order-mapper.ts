import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { OrderItem } from "@/domain/entities/order-module/order-item/order-item";
import { Order } from "@/domain/entities/order-module/order/order";
import { Seller } from "@/domain/entities/order-module/seller/seller";
import { branchesTable } from "../../schema/branch.schema";
import { companiesTable } from "../../schema/company.schema";
import { depositsTable } from "../../schema/deposit.schema";
import { invoicesTable } from "../../schema/invoice.schema";
import { operationsTable } from "../../schema/operation.schema";
import { orderItemsTable } from "../../schema/order-item.schema";
import { ordersTable } from "../../schema/order.schema";
import { sellersTable } from "../../schema/seller.schema";
import { mapClient, PartnerQueryProps } from "../partner/partner-mapper";
import { mapProduct, ProductQueryProps } from "../product/product-mapper";

type BranchQueryProps = typeof branchesTable.$inferSelect & {
  company: typeof companiesTable.$inferSelect | null;
};

type DepositQueryProps = typeof depositsTable.$inferSelect & {
  branch: BranchQueryProps | null;
};

export type OrderItemQueryProps = typeof orderItemsTable.$inferSelect & {
  product: ProductQueryProps | null;
};

export type OrderQueryProps = typeof ordersTable.$inferSelect & {
  seller: typeof sellersTable.$inferSelect | null;
  client: PartnerQueryProps | null;
  operation: typeof operationsTable.$inferSelect | null;
  deposit: DepositQueryProps | null;
  branch: BranchQueryProps | null;
  invoice?: typeof invoicesTable.$inferSelect | null;
  orderItems: OrderItemQueryProps[];
};

function mapBranch(query: BranchQueryProps): Branch {
  if (!query.company) return undefined as never;
  const company = Company.create(query.company.id, query.company.name, query.company.root);
  return Branch.create(query.id, query.name, query.branchOrder, company, query.document);
}

export function mapOrderItem(query: OrderItemQueryProps): OrderItem {
  if (!query.product) return undefined as never;
  return OrderItem.create(
    query.id,
    query.orderForeignId,
    query.sellingPrice,
    query.discount,
    query.quantity,
    mapProduct(query.product),
  );
}

export function mapOrder(query: OrderQueryProps, invoiceForeignId?: string | null): Order {
  if (
    !query.seller ||
    !query.client ||
    !query.operation ||
    !query.deposit ||
    !query.deposit.branch ||
    !query.branch
  ) {
    return undefined as never;
  }
  const seller = Seller.create(
    query.seller.id,
    query.seller.name,
    query.seller.document,
    query.seller.email,
    query.seller.telephone,
    query.seller.isEnable,
  );
  const operation = Operation.create(
    query.operation.id,
    query.operation.name,
    query.operation.isInput,
  );
  return Order.create(
    query.id,
    query.orderNumber,
    invoiceForeignId === undefined ? query.invoice?.id ?? null : invoiceForeignId,
    seller,
    mapClient(query.client),
    operation,
    query.orderItems.map(mapOrderItem),
    Deposit.create(
      query.deposit.id,
      query.deposit.name,
      mapBranch(query.deposit.branch),
    ),
    mapBranch(query.branch),
  );
}
