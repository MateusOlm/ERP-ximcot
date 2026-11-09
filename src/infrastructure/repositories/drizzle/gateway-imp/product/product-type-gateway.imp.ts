import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { productTypesTable } from "../../schema/product-type.schema";

type QueryProps = typeof productTypesTable.$inferSelect;

export class ProductTypeRepositoryDrizzle implements ProductTypeGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new ProductTypeRepositoryDrizzle(drizzle);
  }

  async save(productType: ProductType): Promise<ProductType> {
    await this.drizzle.insert(productTypesTable).values({
      id: productType.id,
      type: productType.type,
      isSalable: productType.isSalable,
    });

    return productType;
  }

  async update(productType: ProductType): Promise<ProductType> {
    await this.drizzle
      .update(productTypesTable)
      .set({
        type: productType.type,
        isSalable: productType.isSalable,
      })
      .where(eq(productTypesTable.id, productType.id));

    return productType;
  }

  async list(): Promise<ProductType[]> {
    const query = await this.drizzle.query.productTypesTable.findMany({});
    return query.map((productType) => this.presentOutput(productType));
  }

  async findById(id: string): Promise<ProductType> {
    const query = await this.drizzle.query.productTypesTable.findFirst({
      where: { id },
    });
    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): ProductType {
    if (!query) return query as never;
    return ProductType.create(query.id, query.type, query.isSalable);
  }
}
