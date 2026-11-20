import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";
import { Usecase } from "../usecases";
import { Tax } from "@/domain/entities/product-module/tax/tax";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindTaxByIdInputDto = {
  id: string;
};

export type FindTaxByIdOutputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
  productForeignId: string;
};

export class FindTaxByIdUsecase implements Usecase<
  FindTaxByIdInputDto,
  FindTaxByIdOutputDto
> {
  private constructor(private taxGateway: TaxGateway) {}

  public static create(taxGateway: TaxGateway) {
    return new FindTaxByIdUsecase(taxGateway);
  }

  async execute({ id }: FindTaxByIdInputDto): Promise<FindTaxByIdOutputDto> {
    let tax: Tax;

    tax = await this.taxGateway.findById(id);

    if (!tax) {
      throw new ResourceNotFoundError("Not found a tax with submitted id");
    }

    const output = this.presentOutput(tax);

    return output;
  }

  private presentOutput(tax: Tax): FindTaxByIdOutputDto {
    const output: FindTaxByIdOutputDto = {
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
