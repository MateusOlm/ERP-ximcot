import { Branch } from "@/domain/entities/company-module/branch/branch";
import { Company } from "@/domain/entities/company-module/company/company";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";
import { InvoicePartner } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners";
import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { branchesTable } from "../../schema/branch.schema";
import { companiesTable } from "../../schema/company.schema";
import { depositsTable } from "../../schema/deposit.schema";
import { invoiceItemsTable } from "../../schema/invoice-item.schema";
import { invoicePartnersTable } from "../../schema/invoice-partners.schema";
import { invoicesTable } from "../../schema/invoice.schema";
import { operationsTable } from "../../schema/operation.schema";
import { mapPayment, PaymentQueryProps } from "../cashier/cashier-mapper";
import { mapOrder, OrderQueryProps } from "../order/order-mapper";
import {
  hasPartnerType,
  mapClient,
  mapManufactor,
  mapPartner,
  mapTransporter,
  PartnerQueryProps,
} from "../partner/partner-mapper";
import { mapProduct, ProductQueryProps } from "../product/product-mapper";

export type BranchQueryProps = typeof branchesTable.$inferSelect & {
  company: typeof companiesTable.$inferSelect | null;
};
export type DepositQueryProps = typeof depositsTable.$inferSelect & {
  branch: BranchQueryProps | null;
};
export type InvoiceItemQueryProps = typeof invoiceItemsTable.$inferSelect & {
  deposit: DepositQueryProps | null;
  product: ProductQueryProps | null;
};
export type InvoicePartnerQueryProps = typeof invoicePartnersTable.$inferSelect & {
  partner: PartnerQueryProps | null;
};
export type InvoiceQueryProps = typeof invoicesTable.$inferSelect & {
  operation: typeof operationsTable.$inferSelect | null;
  order: OrderQueryProps | null;
  partner: PartnerQueryProps | null;
  transporter: PartnerQueryProps | null;
  invoiceItems: InvoiceItemQueryProps[];
  payment: PaymentQueryProps | null;
  branch: BranchQueryProps | null;
};

export function mapBranch(query: BranchQueryProps): Branch {
  if (!query.company) return undefined as never;
  return Branch.create(
    query.id,
    query.name,
    query.branchOrder,
    Company.create(query.company.id, query.company.name, query.company.root),
  );
}

export function mapDeposit(query: DepositQueryProps): Deposit {
  if (!query.branch) return undefined as never;
  return Deposit.create(query.id, query.name, mapBranch(query.branch));
}

export function mapInvoiceItem(query: InvoiceItemQueryProps): InvoiceItem {
  if (!query.deposit || !query.product) return undefined as never;
  return InvoiceItem.create(
    query.id,
    query.invoiceForeignId,
    query.quantity,
    query.unitPrice,
    query.icms,
    query.ipi,
    mapDeposit(query.deposit),
    mapProduct(query.product),
  );
}

export function mapInvoicePartner(query: InvoicePartnerQueryProps): InvoicePartner {
  if (!query.partner) return undefined as never;
  return InvoicePartner.create(query.id, query.inoviceForeignId, mapPartner(query.partner));
}

export function mapInvoice(query: InvoiceQueryProps): Invoice {
  if (!query.operation || !query.partner || !query.transporter || !query.branch) {
    return undefined as never;
  }
  const operation = Operation.create(
    query.operation.id,
    query.operation.name,
    query.operation.isInput,
  );
  const partner = hasPartnerType(query.partner, "MANUFACTOR")
    ? mapManufactor(query.partner)
    : mapClient(query.partner);

  return Invoice.create(
    query.id,
    query.invoiceNumber,
    query.freight_type,
    operation,
    query.order ? mapOrder(query.order, query.id) : null,
    partner,
    mapTransporter(query.transporter),
    query.invoiceItems.map(mapInvoiceItem),
    query.payment ? mapPayment(query.payment) : null,
    mapBranch(query.branch),
  );
}
