import { validateListQuery } from "@/domain/list-query";
import { PartnerListFilters } from "@/domain/entities/partner-module/partner/partner.gateway";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Partner } from "@/domain/entities/partner-module/partner/partner";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListPartnerInputDTO = PartnerListFilters;

export type ListPartnerOutputDTO = {
  partners: {
    id: string;
    name: string;
    document: string;
    isEnable: boolean;
    partnerItems: {
      id: string;
      partnerForeignId: string;
      isEnable: boolean;
      partnerType: { id: string; name: string };
    }[];
  }[];
};

export class ListPartnerUsecase
  implements Usecase<ListPartnerInputDTO, ListPartnerOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly partnerGateway: PartnerGateway) {}

  public static create(
    partnerGateway: PartnerGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListPartnerUsecase(partnerGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    filters: ListPartnerInputDTO = {},
    authenticatedUsername?: string,
  ): Promise<ListPartnerOutputDTO> {
    validateListQuery(filters);
    let partner: Partner[];

    let permission: boolean;
    [partner, permission] = await Promise.all([
      this.partnerGateway.list(filters),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Partner.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(partner);

    return output;
  }

  private presentOutput(partners: Partner[]): ListPartnerOutputDTO {
    return {
      partners: partners.map((partner) => ({
        id: partner.id,
        name: partner.name,
        document: partner.document,
        isEnable: partner.isEnable,
        partnerItems: partner.partnerItems.map((partnerItem) => ({
          id: partnerItem.id,
          partnerForeignId: partner.id,
          isEnable: partnerItem.isEnable,
          partnerType: {
            id: partnerItem.partnerType.id,
            name: partnerItem.partnerType.name,
          },
        })),
      })),
    };
  }
}
