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

export class findPartnerTypeByIdUsecase implements Usecase<
  findPartnerTypeByIdInputDto,
  findPartnerTypeByIdOutputDto
> {
  private constructor(
    private readonly partnerTypeGateway: PartnerTypeGateway,
  ) {}

  public static create(partnerTypeGateway: PartnerTypeGateway) {
    return new findPartnerTypeByIdUsecase(partnerTypeGateway);
  }

  async execute({
    id,
  }: findPartnerTypeByIdInputDto): Promise<findPartnerTypeByIdOutputDto> {
    let partnerType: PartnerType;

    partnerType = await this.partnerTypeGateway.findById(id);

    if (!partnerType) {
      throw new ResourceNotFoundError(
        "Not found an partner type with submitted id",
      );
    }

    const output = this.presentOutput(partnerType);

    return output;
  }

  private presentOutput(partnerType: PartnerType): findPartnerTypeByIdOutputDto {
    const output: findPartnerTypeByIdOutputDto = {
      id: partnerType.id,
      name: partnerType.name,
    };

    return output;
  }
}
