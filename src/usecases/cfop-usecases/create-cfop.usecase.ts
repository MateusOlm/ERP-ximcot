import { CfopGateway } from "@/domain/entities/cfop/cfop.gateway";
import { Usecase } from "../usecases";
import { Cfop } from "@/domain/entities/cfop/cfop";

export type CreateCfopInputDto = {
  name: string;
  cfopNumer: string;
};

export type CreateCfopOutputDto = {
  id: string;
  name: string;
  cfopNumer: string;
};

export class CreateCfopUsecase implements Usecase<
  CreateCfopInputDto,
  CreateCfopOutputDto
> {
  private constructor(private cfopGateway: CfopGateway) {}

  public static create(cfopGateway: CfopGateway) {
    return new CreateCfopUsecase(cfopGateway);
  }

  async execute({
    name,
    cfopNumer,
  }: CreateCfopInputDto): Promise<CreateCfopOutputDto> {
    const newCfop = Cfop.create(undefined, name, cfopNumer);

    await this.cfopGateway.save(newCfop);

    const output = this.presentOutput(newCfop);

    return output;
  }

  private presentOutput(cfop: Cfop): CreateCfopOutputDto {
    const output: CreateCfopOutputDto = {
      id: cfop.id,
      name: cfop.name,
      cfopNumer: cfop.cfopNumer,
    };

    return output;
  }
}
