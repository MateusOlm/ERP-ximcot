import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";
import { PartnerItemGateway } from "@/domain/entities/partner-module/partner-item/partner-item.gateway";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type CreatePartnerItemInputDto = {
  partnerForeignId: string;
  partnerTypeForeignId: string;
};

export type CreatePartnerItemOutputDto = {
  id: string;
  partnerForeignId: string;
  isEnable: boolean;

  partnerType: {
    id: string;
    name: string;
  };
};

export class CreatePartnerItemUsecase
  implements Usecase<CreatePartnerItemInputDto, CreatePartnerItemOutputDto>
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
    const usecase = new CreatePartnerItemUsecase(
      partnerItemGateway,
      partnerTypeGateway,
      partnerGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { partnerForeignId, partnerTypeForeignId }: CreatePartnerItemInputDto,
    authenticatedUsername?: string,
  ): Promise<CreatePartnerItemOutputDto> {
    const [partnerType, partner, permission] = await Promise.all([
      this.partnerTypeGateway.findById(partnerTypeForeignId),
      this.partnerGateway.findById(partnerForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        PartnerItem.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!partnerType || !partner) {
      throw new ResourceNotFoundError(
        "Not found a partner or a partner type with submitted id",
      );
    }

    const newPartnerType = PartnerItem.create(
      undefined,
      partnerForeignId,
      partnerType,
    );

    await this.partnerItemGateway.save(newPartnerType);

    const output = this.presentOutput(newPartnerType);

    return output;
  }

  private presentOutput(partnerItem: PartnerItem): CreatePartnerItemOutputDto {
    const output: CreatePartnerItemOutputDto = {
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
