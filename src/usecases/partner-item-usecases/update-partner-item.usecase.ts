import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";
import { PartnerItemGateway } from "@/domain/entities/partner-module/partner-item/partner-item.gateway";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdatePartnerItemInputDto = {
  id: string;
  partnerForeignId: string;
  partnerTypeForeignId: string;
  isEnable?: boolean;
};

export type UpdatePartnerItemOutputDto = {
  id: string;
  partnerForeignId: string;
  isEnable: boolean;

  partnerType: {
    id: string;
    name: string;
  };
};

export class UpdatePartnerItemUsecase
  implements Usecase<UpdatePartnerItemInputDto, UpdatePartnerItemOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly partnerItemGateway: PartnerItemGateway,
    private readonly partnerTypeGateway: PartnerTypeGateway,
    private readonly partnerGateway: PartnerGateway,
  ) {}

  public static create(
    partnerItemGateway: PartnerItemGateway,
    partnerTypeGateway: PartnerTypeGateway,
    partnerGateway: PartnerGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdatePartnerItemUsecase(
      partnerItemGateway,
      partnerTypeGateway,
      partnerGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      id,
      partnerForeignId,
      partnerTypeForeignId,
      isEnable,
    }: UpdatePartnerItemInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdatePartnerItemOutputDto> {
    const [partnerItem, partnerType, partner, permission] = await Promise.all([
      this.partnerItemGateway.findById(id),
      this.partnerTypeGateway.findById(partnerTypeForeignId),
      this.partnerGateway.findById(partnerForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PartnerItem.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!partnerItem || !partnerType || !partner) {
      throw new ResourceNotFoundError(
        "Not found a partner or a partner type or a partner item with submitted id",
      );
    }

    const newPartnerType = PartnerItem.create(
      id,
      partnerForeignId,
      partnerType,
      isEnable ?? partnerItem.isEnable,
    );

    await this.partnerItemGateway.update(newPartnerType);

    const output = this.presentOutput(newPartnerType);

    return output;
  }

  private presentOutput(partnerItem: PartnerItem): UpdatePartnerItemOutputDto {
    const output: UpdatePartnerItemOutputDto = {
      id: partnerItem.id,
      partnerForeignId: partnerItem.partnerForeignId,
      isEnable: partnerItem.isEnable,
      partnerType: {
        id: partnerItem.partnerType.id,
        name: partnerItem.partnerType.name,
      },
    };

    return output;
  }
}
