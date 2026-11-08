import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";

export interface InvoiceGateway {
  save(invoice: Invoice): Promise<Invoice>;
  update(invoice: Invoice): Promise<Invoice>;
  list(): Promise<Invoice[]>;
  findById(id: string): Promise<Invoice>;
  findLastOrderNumberByBranch(branchForeignId: string): Promise<number>;
}
