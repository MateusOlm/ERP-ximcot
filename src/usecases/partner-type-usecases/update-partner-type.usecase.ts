import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdatePartnerTypeInputDto = {
  id: string;
  name: string;
};

export type UpdatePartnerTypeOutputDto = {
  id: string;
  name: string;
};

export class UpdatePartnerTypeUsecase implements Usecase<
  UpdatePartnerTypeInputDto,
  UpdatePartnerTypeOutputDto
> {
  private constructor(
    private readonly partnerTypeGateway: PartnerTypeGateway,
  ) {}

  public static create(partnerTypeGateway: PartnerTypeGateway) {
    return new UpdatePartnerTypeUsecase(partnerTypeGateway);
  }

  public async execute({
    id,
    name,
  }: UpdatePartnerTypeInputDto): Promise<UpdatePartnerTypeOutputDto> {
    const partnerType: PartnerType =
      await this.partnerTypeGateway.findById(id);

    if (!partnerType) {
      throw new ResourceNotFoundError(
        "Not found a partner type with submitted name",
      );
    }

    const updatedPartnerType = PartnerType.create(id, name);

    await this.partnerTypeGateway.update(updatedPartnerType);

    const output = this.presentOutput(updatedPartnerType);

    return output;
  }

  private presentOutput(partnerType: PartnerType): UpdatePartnerTypeOutputDto {
    const output: UpdatePartnerTypeOutputDto = {
      id: partnerType.id,
      name: partnerType.name,
    };

    return output;
  }
}
