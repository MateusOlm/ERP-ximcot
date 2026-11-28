import { ListQuery } from "@/domain/list-query";
import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";

export type InvoiceListFilters = ListQuery & {
  invoiceNumber?: number;
  partnerForeignId?: string;
  operationForeignId?: string;
  transporterForeignId?: string;
};

export interface InvoiceGateway {
  save(invoice: Invoice): Promise<Invoice>;
  update(invoice: Invoice): Promise<Invoice>;
  list(branchForeignId: string, filters?: InvoiceListFilters): Promise<Invoice[]>;
  listInvoiceByProduct(productForeignId: string, branchForeignId: string): Promise<Invoice[]>;
  findById(id: string): Promise<Invoice>;
  findLastOrderNumberByBranch(branchForeignId: string): Promise<number>;
}
