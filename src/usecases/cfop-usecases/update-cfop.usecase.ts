import { CfopGateway } from "@/domain/entities/cfop/cfop.gateway";
import { Usecase } from "../usecases";
import { Cfop } from "@/domain/entities/cfop/cfop";

export type UpdateCfopInputDto = {
  id: string;
  name: string;
  cfopNumer: string;
};

export type UpdateCfopOutputDto = {
  id: string;
  name: string;
  cfopNumer: string;
};

export class UpdateCfopUsecase implements Usecase<
  UpdateCfopInputDto,
  UpdateCfopOutputDto
> {
  private constructor(private cfopGateway: CfopGateway) {}

  public static create(cfopGateway: CfopGateway) {
    return new UpdateCfopUsecase(cfopGateway);
  }

  async execute({
    id,
    name,
    cfopNumer,
  }: UpdateCfopInputDto): Promise<UpdateCfopOutputDto> {
    const newCfop = Cfop.create(id, name, cfopNumer);

    await this.cfopGateway.save(newCfop);

    const output = this.presentOutput(newCfop);

    return output;
  }

  private presentOutput(cfop: Cfop): UpdateCfopOutputDto {
    const output: UpdateCfopOutputDto = {
      id: cfop.id,
      name: cfop.name,
      cfopNumer: cfop.cfopNumer,
    };

    return output;
  }
}
