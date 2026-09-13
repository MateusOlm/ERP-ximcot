import { TaxGateway } from "@/domain/entities/tax/tax.gateway";
import { Usecase } from "../usecases";
import { Tax } from "@/domain/entities/tax/tax";

export type CreateTaxInputDto = {
  aliquotaIcms: number;
  aliquotaIpi: number;
  icms: number;
  ipi: number;
};

export type CreateTaxOutputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  icms: number;
  ipi: number;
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
    icms,
    ipi,
  }: CreateTaxInputDto): Promise<CreateTaxOutputDto> {
    const tax = Tax.create(undefined, aliquotaIcms, aliquotaIpi, icms, ipi);
    console.log(tax);

    await this.taxGateway.save(tax);

    const output = this.presentOutput(tax);

    return output;
  }

  private presentOutput(tax: Tax): CreateTaxOutputDto {
    const output: CreateTaxOutputDto = {
      id: tax.id,
      aliquotaIcms: tax.aliquotaIcms,
      aliquotaIpi: tax.aliquotaIpi,
      icms: tax.icms,
      ipi: tax.ipi,
    };

    return output;
  }
}
