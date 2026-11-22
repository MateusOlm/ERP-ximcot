import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Usecase } from "../usecases";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { PartnerItemGateway } from "@/domain/entities/partner-module/partner-item/partner-item.gateway";
import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";

export type ListPartnerItemInputDto = void;

export type ListPartnerItemOutputDto = {
  partnerItems: {
    id: string;
    partnerForeignId: string;
    isEnable: boolean;

    partnerType: {
      id: string;
      name: string;
    };
  }[];
};

export class ListPartnerItemUsecase
  implements Usecase<ListPartnerItemInputDto, ListPartnerItemOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly partnerItemGateway: PartnerItemGateway,
  ) {}

  public static create(
    partnerItemGateway: PartnerItemGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListPartnerItemUsecase(partnerItemGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListPartnerItemInputDto,

    authenticatedUsername?: string,
  ): Promise<ListPartnerItemOutputDto> {
    let partnerItem: PartnerItem[];

    let permission: boolean;
    [partnerItem, permission] = await Promise.all([
      this.partnerItemGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PartnerItem.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!partnerItem) {
      throw new ResourceNotFoundError(
        "Not found an partner item with submitted id",
      );
    }

    const output = this.presentOutput(partnerItem);

    return output;
  }

  private presentOutput(partnerItems: PartnerItem[]): ListPartnerItemOutputDto {
    return {
      partnerItems: partnerItems.map((partnerItem) => {
        return {
          id: partnerItem.id,
          partnerForeignId: partnerItem.partnerForeignId,
          isEnable: partnerItem.isEnable,
          partnerType: {
            id: partnerItem.partnerType.id,
            name: partnerItem.partnerType.name,
          },
        };
      }),
    };
  }
}
