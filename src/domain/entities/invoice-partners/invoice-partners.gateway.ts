import { InvoicePartner } from "./invoice-partners";

export interface InvoicePartnerGateway {
  save(invoicePatners: InvoicePartner): Promise<InvoicePartner>;
  update(invoicePatners: InvoicePartner): Promise<InvoicePartner>;
  list(): Promise<InvoicePartner[]>;
  findById(id: string): Promise<InvoicePartner>;
}
