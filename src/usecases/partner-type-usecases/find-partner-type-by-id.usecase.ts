import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { Usecase } from "../usecases";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";

export type findPartnerTypeByIdInputDto = {
  id: string;
};

export type findPartnerTypeByIdOutputDto = {
  id: string;
  name: string;
};

export class findPartnerTypeByIdUsecase
  implements Usecase<findPartnerTypeByIdInputDto, findPartnerTypeByIdOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly partnerTypeGateway: PartnerTypeGateway,
  ) {}

  public static create(
    partnerTypeGateway: PartnerTypeGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new findPartnerTypeByIdUsecase(partnerTypeGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id }: findPartnerTypeByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<findPartnerTypeByIdOutputDto> {
    let partnerType: PartnerType;

    let permission: boolean;
    [partnerType, permission] = await Promise.all([
      this.partnerTypeGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PartnerType.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!partnerType) {
      throw new ResourceNotFoundError(
        "Not found an partner type with submitted id",
      );
    }

    const output = this.presentOutput(partnerType);

    return output;
  }

  private presentOutput(
    partnerType: PartnerType,
  ): findPartnerTypeByIdOutputDto {
    const output: findPartnerTypeByIdOutputDto = {
      id: partnerType.id,
      name: partnerType.name,
    };

    return output;
  }
}
