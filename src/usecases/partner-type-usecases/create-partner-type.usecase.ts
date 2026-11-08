import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { Usecase } from "@/usecases/usecases";

export type CreatePartnerTypeInputDto = {
  name: string;
};

export type CreatePartnerTypeOutputDto = {
  id: string;
  name: string;
};

export class CreatePartnerTypeUsecase implements Usecase<
  CreatePartnerTypeInputDto,
  CreatePartnerTypeOutputDto
> {
  private constructor(private readonly partnerTypeGateway: PartnerTypeGateway) {}

  public static create(partnerTypeGateway: PartnerTypeGateway) {
    return new CreatePartnerTypeUsecase(partnerTypeGateway);
  }

  public async execute({
    name,
  }: CreatePartnerTypeInputDto): Promise<CreatePartnerTypeOutputDto> {

    const partnerType: PartnerType = await this.partnerTypeGateway.findByName(name);

    if (partnerType) {
        throw new ResourceAlreadyExistError("Alredey exist a partner type with submitted name");
    }

    const newPartnerType = PartnerType.create(
      undefined,
      name
    );

    await this.partnerTypeGateway.save(newPartnerType);

    const output = this.presentOutput(newPartnerType);

    return output;
  }

  private presentOutput(partnerType: PartnerType): CreatePartnerTypeOutputDto {
    const output: CreatePartnerTypeOutputDto = {
      id: partnerType.id,
      name: partnerType.name,
    };

    return output;
  }
}
