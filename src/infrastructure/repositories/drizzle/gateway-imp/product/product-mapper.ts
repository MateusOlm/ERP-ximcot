import { Company } from "@/domain/entities/company-module/company/company";
import { Manufactor } from "@/domain/entities/partner-module/partner/manufactor/manufactor";
import { ProductType } from "@/domain/entities/product-module/product-type/product-type";
import { Product } from "@/domain/entities/product-module/product/product";
import { Tax } from "@/domain/entities/product-module/tax/tax";
import { companiesTable } from "../../schema/company.schema";
import { partnersTable } from "../../schema/partner.schema";
import { productTypesTable } from "../../schema/product-type.schema";
import { productsTable } from "../../schema/product.schema";
import { taxsTable } from "../../schema/tax.schema";

export type ProductQueryProps = typeof productsTable.$inferSelect & {
  manufactor: typeof partnersTable.$inferSelect | null;
  tax: typeof taxsTable.$inferSelect | null;
  productType: typeof productTypesTable.$inferSelect | null;
  company: typeof companiesTable.$inferSelect | null;
};

export function mapProduct(query: ProductQueryProps): Product {
  if (!query.productType || !query.company) {
    return undefined as never;
  }
  const manufactor = query.manufactor ? Manufactor.create(
    query.manufactor.id,
    query.manufactor.name,
    query.manufactor.companyName,
    query.manufactor.document,
    query.manufactor.email,
    query.manufactor.telephone,
    query.manufactor.cepCode,
    query.manufactor.street,
    query.manufactor.homeNumber,
    query.manufactor.state,
    query.manufactor.city,
    query.manufactor.neighborhood,
    query.manufactor.addressComplementInfo,
    query.manufactor.additionalAddressInfo,
    query.manufactor.isEnable,
    [],
  ) : null;
  const tax = query.tax
    ? Tax.create(
        query.tax.id,
        query.tax.aliquotaIcms,
        query.tax.aliquotaIpi,
        query.tax.productOrigin,
        query.tax.taxConfiguration,
        query.tax.productForeignId,
      )
    : null;
  const productType = ProductType.create(
    query.productType.id,
    query.productType.type,
    query.productType.isSalable,
  );
  const company = Company.create(query.company.id, query.company.name, query.company.root);
  return Product.create(
    query.id,
    query.code,
    query.description,
    query.manufactorCode,
    query.brand,
    query.observation,
    query.ncm,
    query.isEnable,
    manufactor,
    tax,
    productType,
    company,
  );
}
