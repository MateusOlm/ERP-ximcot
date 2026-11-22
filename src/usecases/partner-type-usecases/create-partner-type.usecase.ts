import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { Usecase } from "@/usecases/usecases";

export type CreatePartnerTypeInputDto = {
  name: string;
};

export type CreatePartnerTypeOutputDto = {
  id: string;
  name: string;
};

export class CreatePartnerTypeUsecase
  implements Usecase<CreatePartnerTypeInputDto, CreatePartnerTypeOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly partnerTypeGateway: PartnerTypeGateway,
  ) {}

  public static create(
    partnerTypeGateway: PartnerTypeGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreatePartnerTypeUsecase(partnerTypeGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { name }: CreatePartnerTypeInputDto,
    authenticatedUsername?: string,
  ): Promise<CreatePartnerTypeOutputDto> {
    const [partnerType, permission] = await Promise.all([
      this.partnerTypeGateway.findByName(name),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PartnerType.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (partnerType) {
      throw new ResourceAlreadyExistError(
        "Alredey exist a partner type with submitted name",
      );
    }

    const newPartnerType = PartnerType.create(undefined, name);

    await this.partnerTypeGateway.save(newPartnerType);

    const output = this.presentOutput(newPartnerType);

    return output;
  }

  private presentOutput(partnerType: PartnerType): CreatePartnerTypeOutputDto {
    const output: CreatePartnerTypeOutputDto = {
      id: partnerType.id,
      name: partnerType.name,
    };

    return output;
  }
}
