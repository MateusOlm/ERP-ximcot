import { InvoiceItem } from "./invoice-item";

export interface InvoiceItemGateway {
  save(invoiceItem: InvoiceItem): Promise<InvoiceItem>;
  update(invoiceItem: InvoiceItem): Promise<InvoiceItem>;
  list(invoiceForeignId: string): Promise<InvoiceItem[]>;
  findById(invoiceForeignId: string, productForeignId: string): Promise<InvoiceItem>;
}