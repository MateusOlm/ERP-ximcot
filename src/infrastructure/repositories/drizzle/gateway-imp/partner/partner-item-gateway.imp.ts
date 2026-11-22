import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";
import { PartnerItemGateway } from "@/domain/entities/partner-module/partner-item/partner-item.gateway";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { partnerItemsTable } from "../../schema/partner-item.schema";
import { partnerTypesTable } from "../../schema/partner-type.schema";

type QueryProps = typeof partnerItemsTable.$inferSelect & {
  partnerType: typeof partnerTypesTable.$inferSelect | null;
};

export class PartnerItemRepositoryDrizzle implements PartnerItemGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new PartnerItemRepositoryDrizzle(drizzle); }

  async save(partnerItem: PartnerItem): Promise<PartnerItem> {
    await this.drizzle.insert(partnerItemsTable).values({
      id: partnerItem.id,
      partnerForeignId: partnerItem.partnerForeignId,
      partnerTypeForeignId: partnerItem.partnerType.id,
      isEnable: partnerItem.isEnable,
    });
    return partnerItem;
  }

  async update(partnerItem: PartnerItem): Promise<PartnerItem> {
    await this.drizzle.update(partnerItemsTable).set({
      partnerForeignId: partnerItem.partnerForeignId,
      partnerTypeForeignId: partnerItem.partnerType.id,
      isEnable: partnerItem.isEnable,
    }).where(eq(partnerItemsTable.id, partnerItem.id));
    return partnerItem;
  }

  async list(): Promise<PartnerItem[]> {
    const query = await this.drizzle.query.partnerItemsTable.findMany({ with: { partnerType: true } });
    return query.map((partnerItem) => this.presentOutput(partnerItem));
  }

  async findById(id: string): Promise<PartnerItem> {
    const query = await this.drizzle.query.partnerItemsTable.findFirst({ where: { id }, with: { partnerType: true } });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): PartnerItem {
    if (!query || !query.partnerType) return undefined as never;
    return PartnerItem.create(
      query.id,
      query.partnerForeignId,
      PartnerType.create(query.partnerType.id, query.partnerType.name),
      query.isEnable,
    );
  }
}
