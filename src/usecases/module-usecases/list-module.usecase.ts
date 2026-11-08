import { ModuleGateway } from "@/domain/entities/access-module/module/module.gateway";
import { Usecase } from "../usecases";
import { Module } from "@/domain/entities/access-module/module/module";

export type ListOrderItemInputDTO = void;

export type ListModuleOutputDTO = {
  modules: { id: string; applicationModule: string }[];
};

export class ListModuleUsecase implements Usecase<
  ListOrderItemInputDTO,
  ListModuleOutputDTO
> {
  private constructor(private readonly moduleGateway: ModuleGateway) {}

  public static create(moduleGateway: ModuleGateway) {
    return new ListModuleUsecase(moduleGateway);
  }

  public async execute(input: void): Promise<ListModuleOutputDTO> {
    let modules: Module[];

    modules = await this.moduleGateway.list();

    const output = this.presentOutput(modules);

    return output;
  }

  private presentOutput(modules: Module[]): ListModuleOutputDTO {
    return {
      modules: modules.map((module) => {
        return {
          id: module.id,
          applicationModule: module.applicationModule,
        };
      }),
    };
  }
}
