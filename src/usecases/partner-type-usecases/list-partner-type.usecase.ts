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

export class ListPartnerTypeUsecase implements Usecase<
  ListPartnerTypeInputDto,
  ListPartnerTypeOutputDto
> {
  private constructor(
    private readonly partnerTypeGateway: PartnerTypeGateway,
  ) {}

  public static create(partnerTypeGateway: PartnerTypeGateway) {
    return new ListPartnerTypeUsecase(partnerTypeGateway);
  }

  async execute(
    input: ListPartnerTypeInputDto,
  ): Promise<ListPartnerTypeOutputDto> {
    let partnerType: PartnerType[];

    partnerType = await this.partnerTypeGateway.list();

    const output = this.presentOutput(partnerType);

    return output;
  }

  private presentOutput(
    partnerTypes: PartnerType[],
  ): ListPartnerTypeOutputDto {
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
