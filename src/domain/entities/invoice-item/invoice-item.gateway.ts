import { InvoiceItem } from "./invoice-item";

export interface InvoiceItemGateway {
  save(invoiceItem: InvoiceItem): Promise<InvoiceItem>;
  update(invoiceItem: InvoiceItem): Promise<InvoiceItem>;
  list(): Promise<InvoiceItem[]>;
  findById(id: string): Promise<InvoiceItem>;
}