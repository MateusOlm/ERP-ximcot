import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class ListTaxUsecase
  implements Usecase<ListTaxInputDto, ListTaxOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private taxGateway: TaxGateway) {}

  public static create(
    taxGateway: TaxGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListTaxUsecase(taxGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListTaxInputDto,
    authenticatedUsername?: string,
  ): Promise<ListTaxOutputDto> {
    let taxs: Tax[];

    let permission: boolean;
    [taxs, permission] = await Promise.all([
      this.taxGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Tax.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
