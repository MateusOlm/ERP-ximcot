import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { partnerTypesTable } from "../../schema/partner-type.schema";

type QueryProps = typeof partnerTypesTable.$inferSelect;

export class PartnerTypeRepositoryDrizzle implements PartnerTypeGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new PartnerTypeRepositoryDrizzle(drizzle); }

  async save(partnerType: PartnerType): Promise<PartnerType> {
    await this.drizzle.insert(partnerTypesTable).values({ id: partnerType.id, name: partnerType.name });
    return partnerType;
  }

  async update(partnerType: PartnerType): Promise<PartnerType> {
    await this.drizzle.update(partnerTypesTable).set({ name: partnerType.name }).where(eq(partnerTypesTable.id, partnerType.id));
    return partnerType;
  }

  async list(): Promise<PartnerType[]> {
    const query = await this.drizzle.query.partnerTypesTable.findMany({});
    return query.map((partnerType) => this.presentOutput(partnerType));
  }

  async findById(id: string): Promise<PartnerType> {
    const query = await this.drizzle.query.partnerTypesTable.findFirst({ where: { id } });
    return this.presentOutput(query);
  }

  async findByName(name: string): Promise<PartnerType> {
    const query = await this.drizzle.query.partnerTypesTable.findFirst({ where: { name } });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): PartnerType {
    if (!query) return query as never;
    return PartnerType.create(query.id, query.name);
  }
}
