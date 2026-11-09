import { InvoicePartner } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners";
import { InvoicePartnerGateway } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { invoicePartnersTable } from "../../schema/invoice-partners.schema";
import { InvoicePartnerQueryProps, mapInvoicePartner } from "./invoice-mapper";

type QueryProps = InvoicePartnerQueryProps;
const partnerWith = { partner: { with: { partnerItems: { with: { partnerType: true } } } } } as const;

export class InvoicePartnerRepositoryDrizzle implements InvoicePartnerGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new InvoicePartnerRepositoryDrizzle(drizzle); }
  async save(entity: InvoicePartner): Promise<InvoicePartner> {
    await this.drizzle.insert(invoicePartnersTable).values({
      id: entity.id, inoviceForeignId: entity.inoviceForeignId, partnerForeignId: entity.partner.id,
    });
    return entity;
  }
  async update(entity: InvoicePartner): Promise<InvoicePartner> {
    await this.drizzle.update(invoicePartnersTable).set({
      inoviceForeignId: entity.inoviceForeignId, partnerForeignId: entity.partner.id,
    }).where(eq(invoicePartnersTable.id, entity.id));
    return entity;
  }
  async list(): Promise<InvoicePartner[]> {
    const query = await this.drizzle.query.invoicePartnersTable.findMany({ with: partnerWith });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<InvoicePartner> {
    const query = await this.drizzle.query.invoicePartnersTable.findFirst({ where: { id }, with: partnerWith });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): InvoicePartner {
    if (!query) return query as never;
    return mapInvoicePartner(query);
  }
}
