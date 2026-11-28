import { allowAllPermissionGateway } from "@/test/helpers/allow-all-permission-gateway";
import { beforeEach, describe, expect, it } from "vitest";
import { Company } from "@/domain/entities/company-module/company/company";
import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { Product } from "@/domain/entities/product-module/product/product";
import { Tax } from "@/domain/entities/product-module/tax/tax";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { CreateProductUsecase } from "@/usecases/product-usecases/create-product.usecase";
import { FindProductByCodeUsecase } from "@/usecases/product-usecases/find-product-by-code.usecase";
import { ListProductUsecase } from "@/usecases/product-usecases/list-product.usecase";
import { UpdateProductUsecase } from "@/usecases/product-usecases/update-product.usecase";
import { InMemoryProductDb } from "./in-memory-product-db";

describe("product use cases", () => {
  const company = Company.create("company-1", "Ximcot", "12345678");
  const otherCompany = Company.create("company-2", "Other", "87654321");
  const manufactor = {
    id: "manufactor-1",
    name: "ACME",
    document: "123",
    email: "acme@test.dev",
    telephone: "81999999999",
  } as any;
  const tax = Tax.create("tax-1", 18, 5, "national", "standard", "product-1");
  const productType = ProductType.create("type-1", "finished", true);
  const dependencies = [
    { findById: async () => manufactor },
    { findById: async () => productType },
  ] as const;
  const input = {
    code: "P001",
    description: "Product",
    manufactorCode: "M001",
    brand: "ACME",
    observation: null,
    ncm: "12345678",
    manufactorForeignId: manufactor.id,
    productTypeForeignId: productType.id,
    companyForeignId: company.id,
  };
  let database: InMemoryProductDb;

  beforeEach(() => {
    database = InMemoryProductDb.create();
  });

  it("creates a product with its related entities", async () => {
    const output = await CreateProductUsecase.create(
      database,
      dependencies[0] as any,
      dependencies[1] as any,
      { findById: async () => company } as any,
      allowAllPermissionGateway,
    ).execute(input);

    expect(output).toMatchObject({
      code: "P001",
      isEnable: true,
      manufactor: { id: manufactor.id },
      tax: null,
      productType: { id: productType.id },
    });
    expect(database.items[0].company).toBe(company);
  });

  it("creates a product without optional manufacturer details", async () => {
    const output = await CreateProductUsecase.create(
      database,
      dependencies[0] as any,
      dependencies[1] as any,
      { findById: async () => company } as any,
      allowAllPermissionGateway,
    ).execute({
      code: "P002",
      description: "Product without manufacturer",
      brand: null,
      observation: null,
      productTypeForeignId: productType.id,
      companyForeignId: company.id,
    });

    expect(output).toMatchObject({ manufactorCode: null, ncm: null, manufactor: null });
    expect(database.items[0].manufactor).toBeNull();
  });

  it("rejects a duplicated code within the same company", async () => {
    const product = Product.create(
      "product-1",
      "P001",
      "Product",
      "M001",
      null,
      null,
      "12345678",
      true,
      manufactor,
      tax,
      productType,
      company,
    );
    database = InMemoryProductDb.create([product]);

    await expect(
      CreateProductUsecase.create(
        database,
        dependencies[0] as any,
        dependencies[1] as any,
        { findById: async () => company } as any,
        allowAllPermissionGateway,
      ).execute(input),
    ).rejects.toBeInstanceOf(ResourceAlreadyExistError);
  });

  it("finds and lists products only in the selected company", async () => {
    const product = Product.create(
      "product-1",
      "P001",
      "Product",
      "M001",
      null,
      null,
      "12345678",
      true,
      manufactor,
      tax,
      productType,
      company,
    );
    const ignored = Product.create(
      "product-2",
      "P001",
      "Other",
      "M002",
      null,
      null,
      "12345678",
      true,
      manufactor,
      tax,
      productType,
      otherCompany,
    );
    database = InMemoryProductDb.create([product, ignored]);

    await expect(
      FindProductByCodeUsecase.create(
        database,
        allowAllPermissionGateway,
      ).execute({
        code: product.code,
        companyForeignId: company.id,
      }),
    ).resolves.toMatchObject({ id: product.id, description: "Product" });

    const listed = await ListProductUsecase.create(
      database,
      allowAllPermissionGateway,
    ).execute({
      companyForeignId: company.id,
    });
    expect(listed.products).toHaveLength(1);
    expect(listed.products[0].id).toBe(product.id);
  });

  it("updates an existing product", async () => {
    const product = Product.create(
      "product-1",
      "P001",
      "Product",
      "M001",
      null,
      null,
      "12345678",
      true,
      manufactor,
      tax,
      productType,
      company,
    );
    database = InMemoryProductDb.create([product]);

    const output = await UpdateProductUsecase.create(
      database,
      dependencies[0] as any,
      dependencies[1] as any,
      allowAllPermissionGateway,
    ).execute({
      ...input,
      id: product.id,
      description: "Updated",
      isEnable: false,
    });

    expect(output).toMatchObject({
      id: product.id,
      description: "Updated",
      isEnable: false,
    });
    expect(database.items[0].description).toBe("Updated");
  });
});
