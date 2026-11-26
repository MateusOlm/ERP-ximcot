import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";

export interface InvoiceItemGateway {
  save(invoiceItem: InvoiceItem): Promise<InvoiceItem>;
  update(invoiceItem: InvoiceItem): Promise<InvoiceItem>;
  list(): Promise<InvoiceItem[]>;
  findById(id: string): Promise<InvoiceItem>;
  deleteInvoiceItem(id: string): Promise<boolean>;
}