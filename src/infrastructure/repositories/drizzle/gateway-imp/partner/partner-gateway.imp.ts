import { listPagination, searchPattern } from "../../list-pagination";
import { Partner } from "@/domain/entities/partner-module/partner/partner";
import { PartnerGateway, PartnerListFilters } from "@/domain/entities/partner-module/partner/partner.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { partnersTable } from "../../schema/partner.schema";
import { mapPartner, PartnerQueryProps } from "./partner-mapper";

type QueryProps = PartnerQueryProps;

export class PartnerRepositoryDrizzle implements PartnerGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new PartnerRepositoryDrizzle(drizzle);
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

  async list(filters: PartnerListFilters = {}): Promise<Partner[]> {
    const query = await this.drizzle.query.partnersTable.findMany({
      ...listPagination(filters),
      orderBy: { id: "asc" },
      where: {
        ...(filters.isEnable !== undefined ? { isEnable: filters.isEnable } : {}),
        ...(filters.name ? { name: { ilike: searchPattern(filters.name) } } : {}),
        ...(filters.document ? { document: { ilike: searchPattern(filters.document) } } : {}),
        ...(filters.partnerTypeForeignId ? { partnerItems: { partnerTypeForeignId: filters.partnerTypeForeignId } } : {}),
        ...(filters.search ? { OR: [
          { name: { ilike: searchPattern(filters.search) } },
          { companyName: { ilike: searchPattern(filters.search) } },
          { document: { ilike: searchPattern(filters.search) } },
          { email: { ilike: searchPattern(filters.search) } },
        ] } : {}),
      },
      with: { partnerItems: { with: { partnerType: true } } },
    });
    return query.map((partner) => this.presentOutput(partner));
  }

  async findById(id: string): Promise<Partner> {
    const query = await this.drizzle.query.partnersTable.findFirst({
      where: { id },
      with: { partnerItems: { with: { partnerType: true } } },
    });
    return this.presentOutput(query);
  }

  async findByDocument(document: string): Promise<Partner> {
    const query = await this.drizzle.query.partnersTable.findFirst({
      where: { document },
      with: { partnerItems: { with: { partnerType: true } } },
    });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): Partner {
    if (!query) return query as never;
    return mapPartner(query);
  }

  private toPersistence(partner: Partner): typeof partnersTable.$inferInsert {
    return {
      id: partner.id,
      name: partner.name,
      companyName: partner.companyName,
      document: partner.document,
      email: partner.email,
      telephone: partner.telephone,
      cepCode: partner.cepCode,
      street: partner.street,
      homeNumber: partner.homeNumber,
      state: partner.state,
      city: partner.city,
      neighborhood: partner.neighborhood,
      addressComplementInfo: partner.addressComplementInfo,
      additionalAddressInfo: partner.additionalAddressInfo,
      isEnable: partner.isEnable,
    };
  }
}
