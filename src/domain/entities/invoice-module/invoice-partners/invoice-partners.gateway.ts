import { InvoicePartner } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners";

export interface InvoicePartnerGateway {
  save(invoicePatners: InvoicePartner): Promise<InvoicePartner>;
  update(invoicePatners: InvoicePartner): Promise<InvoicePartner>;
  list(): Promise<InvoicePartner[]>;
  findById(id: string): Promise<InvoicePartner>;
}
