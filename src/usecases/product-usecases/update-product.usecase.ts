import { ManufactorGateway } from "@/domain/entities/partner-module/partner/manufactor/manufactor.gateway";
import { ProductTypeGateway } from "@/domain/entities/product-module/product-type/product-type.gateway";
import { Product } from "@/domain/entities/product-module/product/product";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateProductInputDto = {
  id: string;
  code: string;
  description: string;
  manufactorCode: string;
  brand: string | null;
  observation: string | null;
  ncm: string;
  isEnable: boolean;
  manufactorForeignId: string;
  taxForeignId: string;
  productTypeForeignId: string;
  companyForeignId: string;
};

export type UpdateProductOutputDto = {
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

export class UpdateProductUsecase implements Usecase<
  UpdateProductInputDto,
  UpdateProductOutputDto
> {
  private constructor(
    private readonly productGateway: ProductGateway,
    private readonly manufactorGateway: ManufactorGateway,
    private readonly taxGateway: TaxGateway,
    private readonly productTypeGateway: ProductTypeGateway,
  ) {}

  public static create(
    productGateway: ProductGateway,
    manufactorGateway: ManufactorGateway,
    taxGateway: TaxGateway,
    productTypeGateway: ProductTypeGateway,
  ) {
    return new UpdateProductUsecase(
      productGateway,
      manufactorGateway,
      taxGateway,
      productTypeGateway,
    );
  }

  public async execute({
    id,
    code,
    manufactorCode,
    description,
    brand,
    observation,
    ncm,
    isEnable,
    manufactorForeignId,
    taxForeignId,
    productTypeForeignId,
    companyForeignId,
  }: UpdateProductInputDto): Promise<UpdateProductOutputDto> {
    const [existProduct, manufactor, tax, productType] = await Promise.all([
      this.productGateway.findByCode(code, companyForeignId),
      this.manufactorGateway.findById(manufactorForeignId),
      this.taxGateway.findById(taxForeignId),
      this.productTypeGateway.findById(productTypeForeignId),
    ]);

    if (!existProduct) {
      throw new ResourceNotFoundError(
        "Not found a product with submitted code",
      );
    }

    const updatedProduct = Product.create(
      id,
      code,
      description,
      manufactorCode,
      brand,
      observation,
      ncm,
      isEnable,
      manufactor,
      tax,
      productType,
      existProduct.company,
    );

    await this.productGateway.update(updatedProduct);

    const output = this.presentOutput(updatedProduct);

    return output;
  }

  private presentOutput(product: Product): UpdateProductOutputDto {
    const output: UpdateProductOutputDto = {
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