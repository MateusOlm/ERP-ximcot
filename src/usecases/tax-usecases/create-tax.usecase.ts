import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";
import { Usecase } from "../usecases";
import { Tax } from "@/domain/entities/product-module/tax/tax";

export type CreateTaxInputDto = {
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
};

export type CreateTaxOutputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
};

export class CreateTaxUsecase implements Usecase<
  CreateTaxInputDto,
  CreateTaxOutputDto
> {
  private constructor(private readonly taxGateway: TaxGateway) {}

  public static create(taxGateway: TaxGateway) {
    return new CreateTaxUsecase(taxGateway);
  }

  async execute({
    aliquotaIcms,
    aliquotaIpi,
    productOrigin,
    taxConfiguration,
  }: CreateTaxInputDto): Promise<CreateTaxOutputDto> {
    const tax = Tax.create(undefined, aliquotaIcms, aliquotaIpi, productOrigin, taxConfiguration);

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
    };

    return output;
  }
}
