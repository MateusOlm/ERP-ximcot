import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class FindTaxByIdUsecase
  implements Usecase<FindTaxByIdInputDto, FindTaxByIdOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private taxGateway: TaxGateway) {}

  public static create(
    taxGateway: TaxGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindTaxByIdUsecase(taxGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id }: FindTaxByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindTaxByIdOutputDto> {
    let tax: Tax;

    let permission: boolean;
    [tax, permission] = await Promise.all([
      this.taxGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Tax.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
