import { Usecase } from "../usecases";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { PartnerItemGateway } from "@/domain/entities/partner-module/partner-item/partner-item.gateway";
import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";

export type findPartnerItemByIdInputDto = {
  id: string;
};

export type findPartnerItemByIdOutputDto = {
  id: string;
  partnerForeignId: string;
  isEnable: boolean;

  partnerType: {
    id: string;
    name: string;
  };
};

export class findPartnerItemByIdUsecase implements Usecase<
  findPartnerItemByIdInputDto,
  findPartnerItemByIdOutputDto
> {
  private constructor(
    private readonly partnerItemGateway: PartnerItemGateway,
  ) {}

  public static create(partnerItemGateway: PartnerItemGateway) {
    return new findPartnerItemByIdUsecase(partnerItemGateway);
  }

  async execute({
    id,
  }: findPartnerItemByIdInputDto): Promise<findPartnerItemByIdOutputDto> {
    let partnerItem: PartnerItem;

    partnerItem = await this.partnerItemGateway.findById(id);

    if (!partnerItem) {
      throw new ResourceNotFoundError(
        "Not found an partner item with submitted id",
      );
    }

    const output = this.presentOutput(partnerItem);

    return output;
  }

  private presentOutput(partnerItem: PartnerItem): findPartnerItemByIdOutputDto {
    const output: findPartnerItemByIdOutputDto = {
      id: partnerItem.id,
      partnerForeignId: partnerItem.partnerForeignId,
      isEnable: partnerItem.isEnable,
      partnerType: {
        id: partnerItem.partnerType.id,
        name: partnerItem.partnerType.name
      }
    };

    return output;
  }
}
