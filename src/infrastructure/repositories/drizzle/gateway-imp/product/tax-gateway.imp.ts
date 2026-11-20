import { Tax } from "@/domain/entities/product-module/tax/tax";
import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";
import { taxsTable } from "../../schema/tax.schema";
import { DrizzleDB } from "../../drizzle";
import { eq } from "drizzle-orm";

type QueryProps = typeof taxsTable.$inferSelect;

export class TaxRepositoryDrizzle implements TaxGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new TaxRepositoryDrizzle(drizzle);
  }

  async save(tax: Tax): Promise<Tax> {
    await this.drizzle.insert(taxsTable).values({
      id: tax.id,
      aliquotaIcms: tax.aliquotaIcms,
      aliquotaIpi: tax.aliquotaIpi,
      productOrigin: tax.productOrigin,
      taxConfiguration: tax.taxConfiguration,
      productForeignId: tax.productForeignId,
    });

    return tax;
  }

  async update(tax: Tax): Promise<Tax> {
    await this.drizzle
      .update(taxsTable)
      .set({
        aliquotaIcms: tax.aliquotaIcms,
        aliquotaIpi: tax.aliquotaIpi,
        productOrigin: tax.productOrigin,
        taxConfiguration: tax.taxConfiguration,
        productForeignId: tax.productForeignId,
      })
      .where(eq(taxsTable.id, tax.id));

    return tax;
  }
  async list(): Promise<Tax[]> {
    const query = await this.drizzle.query.taxsTable.findMany({});

    return query.map((tax) => {
      return this.presentOutput(tax);
    });
  }

  async findById(id: string): Promise<Tax> {
    const query = await this.drizzle.query.taxsTable.findFirst({
      where: {
        id,
      },
    });

    return this.presentOutput(query);
  }

  async findByProductForeignId(productForeignId: string): Promise<Tax> {
    const query = await this.drizzle.query.taxsTable.findFirst({
      where: { productForeignId },
    });

    return this.presentOutput(query);
  }

  private presentOutput(query: QueryProps | undefined): Tax {
    if (!query) return query as never;
    return Tax.create(
      query.id,
      query.aliquotaIcms,
      query.aliquotaIpi,
      query.productOrigin,
      query.taxConfiguration,
      query.productForeignId,
    );
  }
}
