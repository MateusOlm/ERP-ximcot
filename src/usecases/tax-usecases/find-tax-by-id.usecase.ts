import { TaxGateway } from "@/domain/entities/tax/tax.gateway";
import { Usecase } from "../usecases";
import { Tax } from "@/domain/entities/tax/tax";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindTaxByIdInputDto = {
  id: string;
};

export type FindTaxByIdOutputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  icms: number;
  ipi: number;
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
      icms: tax.icms,
      ipi: tax.ipi,
    };

    return output;
  }
}
