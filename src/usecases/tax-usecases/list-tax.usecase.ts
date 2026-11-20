import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";
import { Usecase } from "../usecases";
import { Tax } from "@/domain/entities/product-module/tax/tax";

export type ListTaxInputDto = void;

export type ListTaxOutputDto = {
  taxs: {
    id: string;
    aliquotaIcms: number;
    aliquotaIpi: number;
    productOrigin: string;
    taxConfiguration: string;
    productForeignId: string;
  }[];
};

export class ListTaxUsecase implements Usecase<
  ListTaxInputDto,
  ListTaxOutputDto
> {
  private constructor(private taxGateway: TaxGateway) {}

  public static create(taxGateway: TaxGateway) {
    return new ListTaxUsecase(taxGateway);
  }

  async execute(input: ListTaxInputDto): Promise<ListTaxOutputDto> {
    let taxs: Tax[];

    taxs = await this.taxGateway.list();

    const output = this.presentOutput(taxs);

    return output;
  }

  private presentOutput(taxs: Tax[]): ListTaxOutputDto {
    return {
      taxs: taxs.map((tax) => {
        return {
          id: tax.id,
          aliquotaIcms: tax.aliquotaIcms,
          aliquotaIpi: tax.aliquotaIpi,
          productOrigin: tax.productOrigin,
          taxConfiguration: tax.taxConfiguration,
          productForeignId: tax.productForeignId,
        };
      }),
    };
  }
}
