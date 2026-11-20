import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";
import { Usecase } from "../usecases";
import { Tax } from "@/domain/entities/product-module/tax/tax";
import { ProductGateway } from "@/domain/entities/product-module/product/product.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateTaxInputDto = {
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
  productForeignId: string;
  companyForeignId: string;
};

export type CreateTaxOutputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
  productForeignId: string;
};

export class CreateTaxUsecase implements Usecase<
  CreateTaxInputDto,
  CreateTaxOutputDto
> {
  private constructor(
    private readonly taxGateway: TaxGateway,
    private readonly productGateway: ProductGateway,
  ) {}

  public static create(taxGateway: TaxGateway, productGateway: ProductGateway) {
    return new CreateTaxUsecase(taxGateway, productGateway);
  }

  async execute({
    aliquotaIcms,
    aliquotaIpi,
    productOrigin,
    taxConfiguration,
    productForeignId,
    companyForeignId,
  }: CreateTaxInputDto): Promise<CreateTaxOutputDto> {
    const [product, existingTax] = await Promise.all([
      this.productGateway.findById(productForeignId, companyForeignId),
      this.taxGateway.findByProductForeignId(productForeignId),
    ]);

    if (!product) {
      throw new ResourceNotFoundError("Not found a product with submitted id");
    }

    if (existingTax) {
      throw new ResourceAlreadyExistError(
        "Already exists a tax configuration for the submitted product",
      );
    }

    const tax = Tax.create(
      undefined,
      aliquotaIcms,
      aliquotaIpi,
      productOrigin,
      taxConfiguration,
      productForeignId,
    );

    await this.taxGateway.save(tax);

    const output = this.presentOutput(tax);

    return output;
  }

  private presentOutput(tax: Tax): CreateTaxOutputDto {
    const output: CreateTaxOutputDto = {
      id: tax.id,
      aliquotaIcms: tax.aliquotaIcms,
      aliquotaIpi: tax.aliquotaIpi,
      productOrigin: tax.productOrigin,
      taxConfiguration: tax.taxConfiguration,
      productForeignId: tax.productForeignId,
    };

    return output;
  }
}
