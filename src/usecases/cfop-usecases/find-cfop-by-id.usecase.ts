import { CfopGateway } from "@/domain/entities/cfop/cfop.gateway";
import { Usecase } from "../usecases";
import { Cfop } from "@/domain/entities/cfop/cfop";

export type FindCfopByIdInputDto = {
  id: string;
};

export type FindCfopByIdOutputDto = {
  id: string;
  name: string;
  cfopNumer: string;
};

export class FindCfopByIdUsecase implements Usecase<
  FindCfopByIdInputDto,
  FindCfopByIdOutputDto
> {
  private constructor(private cfopGateway: CfopGateway) {}

  public static create(cfopGateway: CfopGateway) {
    return new FindCfopByIdUsecase(cfopGateway);
  }

  async execute({ id }: FindCfopByIdInputDto): Promise<FindCfopByIdOutputDto> {
    let cfop: Cfop;

    cfop = await this.cfopGateway.findById(id);

    const output = this.presentOutput(cfop);

    return output;
  }

  private presentOutput(cfop: Cfop): FindCfopByIdOutputDto {
    const output: FindCfopByIdOutputDto = {
      id: cfop.id,
      name: cfop.name,
      cfopNumer: cfop.cfopNumer,
    };

    return output;
  }
}
