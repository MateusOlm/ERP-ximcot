import { ModuleGateway } from "@/domain/entities/module/module.gateway";
import { Usecase } from "../usecases";
import { Module } from "@/domain/entities/module/module";

export type FindModuleByIdInputDTO = {
  id: string;
};

export type FindModuleByIdOutputDTO = {
  id: string;
  applicationModule: string;
};

export class FindModuleByIdUsecase implements Usecase<
  FindModuleByIdInputDTO,
  FindModuleByIdOutputDTO
> {
  private constructor(private readonly moduleGateway: ModuleGateway) {}

  public static create(moduleGateway: ModuleGateway) {
    return new FindModuleByIdUsecase(moduleGateway);
  }

  public async execute({
    id,
  }: FindModuleByIdInputDTO): Promise<FindModuleByIdOutputDTO> {
    let module: Module;

    module = await this.moduleGateway.findById(id);

    const output = this.presentOutput(module);

    return module;
  }

  private presentOutput(module: Module): FindModuleByIdOutputDTO {
    const output: FindModuleByIdOutputDTO = {
      id: module.id,
      applicationModule: module.applicationModule,
    };

    return output;
  }
}
