import { listPagination, searchPattern } from "../../list-pagination";
import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway, ProductListFilters } from "@/domain/entities/product-module/product/product.gateway";
import { productsTable } from "../../schema/product.schema";
import { eq, sql } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { mapProduct, ProductQueryProps } from "./product-mapper";

type QueryProps = ProductQueryProps;

export class ProductRepositoryDrizzle implements ProductGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}

  public static create(drizzle: DrizzleDB) {
    return new ProductRepositoryDrizzle(drizzle);
  }

  async save(product: Product): Promise<Product> {
    await this.drizzle.insert(productsTable).values({
      id: product.id,
      code: product.code,
      description: product.description,
      manufactorCode: product.manufactorCode,
      brand: product.brand,
      observation: product.observation,
      ncm: product.ncm,
      isEnable: product.isEnable,
      manufactorForeignId: product.manufactor?.id ?? null,
      productTypeForeignId: product.productType.id,
      companyForeignId: product.company.id,
    });

    return product;
  }

  async update(product: Product): Promise<Product> {
    await this.drizzle
      .update(productsTable)
      .set({
        code: product.code,
        description: product.description,
        manufactorCode: product.manufactorCode,
        brand: product.brand,
        observation: product.observation,
        ncm: product.ncm,
        isEnable: product.isEnable,
        manufactorForeignId: product.manufactor?.id ?? null,
        productTypeForeignId: product.productType.id,
        companyForeignId: product.company.id,
      })
      .where(eq(productsTable.id, product.id));

    return product;
  }

  async list(companyForeignId: string, filters: ProductListFilters = {}): Promise<Product[]> {
    const query = await this.drizzle.query.productsTable.findMany({
      ...listPagination(filters),
      orderBy: { id: "asc" },
      where: {
        companyForeignId,
        ...(filters.isEnable !== undefined ? { isEnable: filters.isEnable } : {}),
        ...(filters.manufactorForeignId !== undefined ? { manufactorForeignId: filters.manufactorForeignId } : {}),
        ...(filters.productTypeForeignId !== undefined ? { productTypeForeignId: filters.productTypeForeignId } : {}),
        ...(filters.code ? { code: { ilike: searchPattern(filters.code) } } : {}),
        ...(filters.description ? { description: { ilike: searchPattern(filters.description) } } : {}),
        ...(filters.search ? { OR: [
          { code: { ilike: searchPattern(filters.search) } },
          { description: { ilike: searchPattern(filters.search) } },
          { manufactorCode: { ilike: searchPattern(filters.search) } },
        ] } : {}),
      },
      with: {
        company: true,
        manufactor: true,
        productType: true,
        tax: true,
      },
    });
    return query.map((product) => {
      return this.presentOutput(product);
    })
  }

  async findById(id: string, companyForeignId: string): Promise<Product> {
    const query = await this.drizzle.query.productsTable.findFirst({
      where: {
        id,
        companyForeignId,
      },
      with: {
        company: true,
        manufactor: true,
        productType: true,
        tax: true,
      },
    });

    return this.presentOutput(query);
  }

  async findByCode(code: string, companyForeignId: string): Promise<Product> {
    const query = await this.drizzle.query.productsTable.findFirst({
      where: {
        code,
        companyForeignId,
      },
      with: {
        company: true,
        manufactor: true,
        productType: true,
        tax: true,
      },
    });

    return this.presentOutput(query);
  }

  async findLastProductCode(companyForeignId: string): Promise<string> {
    const [result] = await this.drizzle
      .select({
        lastProductCode: sql<string | null>`max(case
          when ${productsTable.code} ~ '^[0-9]+$'
          then ${productsTable.code}::numeric
        end)::text`,
      })
      .from(productsTable)
      .where(eq(productsTable.companyForeignId, companyForeignId));

    return result?.lastProductCode ?? "";
  }

  private presentOutput(query: QueryProps | undefined): Product {
    if (!query) return query as never;
    return mapProduct(query);
  }
}
