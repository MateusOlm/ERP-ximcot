import { TransporterGateway } from "@/domain/entities/partner-module/partner/transporter/transporter.gateway";
import { Partner } from "@/domain/entities/partner-module/partner/partner";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { partnersTable } from "../../schema/partner.schema";
import { hasPartnerType, mapTransporter, PartnerQueryProps } from "./partner-mapper";

type QueryProps = PartnerQueryProps;

export class TransporterRepositoryDrizzle implements TransporterGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new TransporterRepositoryDrizzle(drizzle);
  }

  async save(partner: Partner): Promise<Partner> {
    await this.drizzle.insert(partnersTable).values(this.toPersistence(partner));
    return partner;
  }

  async update(partner: Partner): Promise<Partner> {
    const { id: _, ...values } = this.toPersistence(partner);
    await this.drizzle.update(partnersTable).set(values).where(eq(partnersTable.id, partner.id));
    return partner;
  }

  async list(): Promise<Partner[]> {
    const query = await this.drizzle.query.partnersTable.findMany({
      with: { partnerItems: { with: { partnerType: true } } },
    });
    return query.filter((partner) => hasPartnerType(partner, "TRANSPORTER")).map((partner) => this.presentOutput(partner));
  }

  async findById(id: string): Promise<Partner> {
    const query = await this.findQuery({ id });
    return this.presentOutput(query);
  }

  async findByDocument(document: string): Promise<Partner> {
    const query = await this.findQuery({ document });
    return this.presentOutput(query);
  }

  private async findQuery(where: { id: string } | { document: string }) {
    const query = await this.drizzle.query.partnersTable.findFirst({
      where,
      with: { partnerItems: { with: { partnerType: true } } },
    });
    return query && hasPartnerType(query, "TRANSPORTER") ? query : undefined;
  }

  private presentOutput(query: QueryProps | undefined): Partner {
    if (!query) return query as never;
    return mapTransporter(query);
  }

  private toPersistence(partner: Partner): typeof partnersTable.$inferInsert {
    return {
      id: partner.id, name: partner.name, companyName: partner.companyName,
      document: partner.document, email: partner.email, telephone: partner.telephone,
      cepCode: partner.cepCode, street: partner.street, homeNumber: partner.homeNumber,
      state: partner.state, city: partner.city, neighborhood: partner.neighborhood,
      addressComplementInfo: partner.addressComplementInfo,
      additionalAddressInfo: partner.additionalAddressInfo, isEnable: partner.isEnable,
    };
  }
}
