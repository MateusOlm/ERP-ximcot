import { TaxGateway } from "@/domain/entities/tax/tax.gateway";
import { Usecase } from "../usecases";
import { Tax } from "@/domain/entities/tax/tax";

export type UpdateTaxInputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  icms: number;
  ipi: number;
};

export type UpdateTaxOutputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  icms: number;
  ipi: number;
};

export class UpdateTaxUsecase implements Usecase<
  UpdateTaxInputDto,
  UpdateTaxOutputDto
> {
  private constructor(private readonly taxGateway: TaxGateway) {}

  public static create(taxGateway: TaxGateway) {
    return new UpdateTaxUsecase(taxGateway);
  }

  async execute({
    id,
    aliquotaIcms,
    aliquotaIpi,
    icms,
    ipi,
  }: UpdateTaxInputDto): Promise<UpdateTaxOutputDto> {
    const tax = Tax.create(id, aliquotaIcms, aliquotaIpi, icms, ipi);
    console.log(tax);

    await this.taxGateway.save(tax);

    const output = this.presentOutput(tax);

    return output;
  }

  private presentOutput(tax: Tax): UpdateTaxOutputDto {
    const output: UpdateTaxOutputDto = {
      id: tax.id,
      aliquotaIcms: tax.aliquotaIcms,
      aliquotaIpi: tax.aliquotaIpi,
      icms: tax.icms,
      ipi: tax.ipi,
    };

    return output;
  }
}
