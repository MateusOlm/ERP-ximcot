import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdatePartnerTypeInputDto = {
  id: string;
  name: string;
};

export type UpdatePartnerTypeOutputDto = {
  id: string;
  name: string;
};

export class UpdatePartnerTypeUsecase
  implements Usecase<UpdatePartnerTypeInputDto, UpdatePartnerTypeOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly partnerTypeGateway: PartnerTypeGateway,
  ) {}

  public static create(
    partnerTypeGateway: PartnerTypeGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdatePartnerTypeUsecase(partnerTypeGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id, name }: UpdatePartnerTypeInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdatePartnerTypeOutputDto> {
    const [partnerType, permission] = await Promise.all([
      this.partnerTypeGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PartnerType.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!partnerType) {
      throw new ResourceNotFoundError(
        "Not found a partner type with submitted name",
      );
    }

    const updatedPartnerType = PartnerType.create(id, name);

    await this.partnerTypeGateway.update(updatedPartnerType);

    const output = this.presentOutput(updatedPartnerType);

    return output;
  }

  private presentOutput(partnerType: PartnerType): UpdatePartnerTypeOutputDto {
    const output: UpdatePartnerTypeOutputDto = {
      id: partnerType.id,
      name: partnerType.name,
    };

    return output;
  }
}
