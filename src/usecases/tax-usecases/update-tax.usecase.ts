import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { TaxGateway } from "@/domain/entities/product-module/tax/tax.gateway";
import { Usecase } from "../usecases";
import { Tax } from "@/domain/entities/product-module/tax/tax";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateTaxInputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
};

export type UpdateTaxOutputDto = {
  id: string;
  aliquotaIcms: number;
  aliquotaIpi: number;
  productOrigin: string;
  taxConfiguration: string;
  productForeignId: string;
};

export class UpdateTaxUsecase
  implements Usecase<UpdateTaxInputDto, UpdateTaxOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly taxGateway: TaxGateway) {}

  public static create(
    taxGateway: TaxGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateTaxUsecase(taxGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      id,
      aliquotaIcms,
      aliquotaIpi,
      productOrigin,
      taxConfiguration,
    }: UpdateTaxInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateTaxOutputDto> {
    const [existTax, permission] = await Promise.all([
      this.taxGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Tax.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existTax) {
      throw new ResourceNotFoundError("Not found a Tax with submitted id");
    }

    const tax = Tax.create(
      id,
      aliquotaIcms,
      aliquotaIpi,
      productOrigin,
      taxConfiguration,
      existTax.productForeignId,
    );

    await this.taxGateway.update(tax);

    const output = this.presentOutput(tax);

    return output;
  }

  private presentOutput(tax: Tax): UpdateTaxOutputDto {
    const output: UpdateTaxOutputDto = {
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
