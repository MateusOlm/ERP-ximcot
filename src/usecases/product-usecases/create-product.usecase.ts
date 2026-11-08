import { CompanyGateway } from "@/domain/entities/company-module/company/company.gateway";
import { ManufactorGateway } from "@/domain/entities/partner-module/partner/manufactor/manufactor.gateway";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type CreateProductInputDto = {
  code: string;
  description: string;
  manufactorCode: string;
  brand: string | null;
  observation: string | null;
  ncm: string;
  manufactorForeignId: string;
  taxForeignId: string;
  productTypeForeignId: string;
  companyForeignId: string;
};

export type CreateProductOutputDto = {
  id: string;
  code: string;
  description: string;
  manufactorCode: string;
  brand: string | null;
  observation: string | null;
  ncm: string;
  isEnable: boolean;

  manufactor: {
    id: string;
    name: string;
    document: string;
    email: string | null;
    telephone: string | null;
  };
  tax: {
    id: string;
    aliquotaIcms: number;
    aliquotaIpi: number;
    productOrigin: string;
    taxConfiguration: string;
  };
  productType: {
    id: string;
    type: string;
    isSalable: boolean;
  };
};

export class CreateProductUsecase implements Usecase<
  CreateProductInputDto,
  CreateProductOutputDto
> {
  private constructor(
    private readonly productGateway: ProductGateway,
    private readonly manufactorGateway: ManufactorGateway,
    private readonly taxGateway: TaxGateway,
    private readonly productTypeGateway: ProductTypeGateway,
    private readonly companyGateway: CompanyGateway,
  ) {}

  public static create(
    productGateway: ProductGateway,
    manufactorGateway: ManufactorGateway,
    taxGateway: TaxGateway,
    productTypeGateway: ProductTypeGateway,
    companyGateway: CompanyGateway,
  ) {
    return new CreateProductUsecase(
      productGateway,
      manufactorGateway,
      taxGateway,
      productTypeGateway,
      companyGateway,
    );
  }

  public async execute({
    code,
    description,
    manufactorCode,
    brand,
    observation,
    ncm,
    manufactorForeignId,
    taxForeignId,
    productTypeForeignId,
    companyForeignId,
  }: CreateProductInputDto): Promise<CreateProductOutputDto> {
    const [existProduct, manufactor, tax, productType, company] = await Promise.all([
      this.productGateway.findByCode(code, companyForeignId),
      this.manufactorGateway.findById(manufactorForeignId),
      this.taxGateway.findById(taxForeignId),
      this.productTypeGateway.findById(productTypeForeignId),
      this.companyGateway.findById(companyForeignId),
    ]);

    if (!tax || !manufactor || !productType || !company) {
      throw new ResourceNotFoundError(
        "Not found a tax or a manufactor or a product type or company with submitted id",
      );
    }

    if (existProduct) {
      throw new ResourceAlreadyExistError(
        "Already exists a product with the submitted code",
      );
    }

    const newProduct = Product.create(
      undefined,
      code,
      description,
      manufactorCode,
      brand,
      observation,
      ncm,
      true,
      manufactor,
      tax,
      productType,
      company,
    );

    await this.productGateway.save(newProduct);

    const output = this.presentOutput(newProduct);

    return output;
  }

  private presentOutput(product: Product): CreateProductOutputDto {
    const output: CreateProductOutputDto = {
      id: product.id,
      code: product.code,
      description: product.description,
      manufactorCode: product.manufactorCode,
      brand: product.brand,
      observation: product.observation,
      ncm: product.ncm,
      isEnable: product.isEnable,
      manufactor: {
        id: product.manufactor.id,
        name: product.manufactor.name,
        document: product.manufactor.document,
        email: product.manufactor.email,
        telephone: product.manufactor.telephone,
      },
      tax: {
        id: product.tax.id,
        aliquotaIcms: product.tax.aliquotaIcms,
        aliquotaIpi: product.tax.aliquotaIpi,
        productOrigin: product.tax.productOrigin,
        taxConfiguration: product.tax.taxConfiguration,
      },
      productType: {
        id: product.productType.id,
        type: product.productType.type,
        isSalable: product.productType.isSalable,
      },
    };

    return output;
  }
}