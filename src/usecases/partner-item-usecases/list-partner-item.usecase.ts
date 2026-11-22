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

export class ListPartnerItemUsecase implements Usecase<
  ListPartnerItemInputDto,
  ListPartnerItemOutputDto
> {
  private constructor(
    private readonly partnerItemGateway: PartnerItemGateway,
  ) {}

  public static create(partnerItemGateway: PartnerItemGateway) {
    return new ListPartnerItemUsecase(partnerItemGateway);
  }

  async execute(
    input: ListPartnerItemInputDto,
  ): Promise<ListPartnerItemOutputDto> {
    let partnerItem: PartnerItem[];

    partnerItem = await this.partnerItemGateway.list();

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
