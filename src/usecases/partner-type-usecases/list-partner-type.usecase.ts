import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { Usecase } from "../usecases";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";

export type ListPartnerTypeInputDto = void;

export type ListPartnerTypeOutputDto = {
  partnerTypes: {
    id: string;
    name: string;
  }[];
};

export class ListPartnerTypeUsecase
  implements Usecase<ListPartnerTypeInputDto, ListPartnerTypeOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly partnerTypeGateway: PartnerTypeGateway,
  ) {}

  public static create(
    partnerTypeGateway: PartnerTypeGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListPartnerTypeUsecase(partnerTypeGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListPartnerTypeInputDto,

    authenticatedUsername?: string,
  ): Promise<ListPartnerTypeOutputDto> {
    let partnerType: PartnerType[];

    let permission: boolean;
    [partnerType, permission] = await Promise.all([
      this.partnerTypeGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PartnerType.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(partnerType);

    return output;
  }

  private presentOutput(partnerTypes: PartnerType[]): ListPartnerTypeOutputDto {
    return {
      partnerTypes: partnerTypes.map((partnerType) => {
        return {
          id: partnerType.id,
          name: partnerType.name,
        };
      }),
    };
  }
}
