import { Seller } from "@/domain/entities/order-module/seller/seller";
import { SellerGateway } from "@/domain/entities/order-module/seller/seller.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { sellersTable } from "../../schema/seller.schema";

type QueryProps = typeof sellersTable.$inferSelect;

export class SellerRepositoryDrizzle implements SellerGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new SellerRepositoryDrizzle(drizzle); }
  async save(entity: Seller): Promise<Seller> {
    await this.drizzle.insert(sellersTable).values({
      id: entity.id, name: entity.name, document: entity.document,
      email: entity.email, telephone: entity.telephone, isEnable: entity.isEnable,
    });
    return entity;
  }
  async update(entity: Seller): Promise<Seller> {
    await this.drizzle.update(sellersTable).set({
      name: entity.name, document: entity.document, email: entity.email,
      telephone: entity.telephone, isEnable: entity.isEnable,
    }).where(eq(sellersTable.id, entity.id));
    return entity;
  }
  async list(): Promise<Seller[]> {
    const query = await this.drizzle.query.sellersTable.findMany({});
    return query.map((item) => this.presentOutput(item));
  }
  async findByDocument(document: string): Promise<Seller> {
    const query = await this.drizzle.query.sellersTable.findFirst({ where: { document } });
    return this.presentOutput(query);
  }
  async findById(id: string): Promise<Seller> {
    const query = await this.drizzle.query.sellersTable.findFirst({ where: { id } });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): Seller {
    if (!query) return query as never;
    return Seller.create(query.id, query.name, query.document, query.email, query.telephone, query.isEnable);
  }
}
