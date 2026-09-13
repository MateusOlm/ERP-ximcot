import { CfopGateway } from "@/domain/entities/cfop/cfop.gateway";
import { Usecase } from "../usecases";
import { Cfop } from "@/domain/entities/cfop/cfop";

export type ListCfopInputDto = void;

export type ListCfopOutputDto = {
  cfops: {
    id: string;
    name: string;
    cfopNumer: string;
  }[];
};

export class ListCfopUsecase implements Usecase<
  ListCfopInputDto,
  ListCfopOutputDto
> {
  private constructor(private cfopGateway: CfopGateway) {}

  public static create(cfopGateway: CfopGateway) {
    return new ListCfopUsecase(cfopGateway);
  }

  async execute(input: ListCfopInputDto): Promise<ListCfopOutputDto> {
    let cfops: Cfop[];

    cfops = await this.cfopGateway.list();

    const output = this.presentOutput(cfops);

    return output;
  }

  private presentOutput(cfops: Cfop[]): ListCfopOutputDto {
    return {
      cfops: cfops.map((cfop) => {
        return {
          id: cfop.id,
          name: cfop.name,
          cfopNumer: cfop.cfopNumer,
        };
      }),
    };
  }
}
