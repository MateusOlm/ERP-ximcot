import { ModuleGateway } from "@/domain/entities/access-module/module/module.gateway";
import { Usecase } from "../usecases";
import { Module } from "@/domain/entities/access-module/module/module";

export type CreateModuleInputDTO = {
  applicationModule: string;
};

export type CreateModuleOutputDTO = {
  id: string;
  applicationModule: string;
};

export class CreateModuleUsecase implements Usecase<
  CreateModuleInputDTO,
  CreateModuleOutputDTO
> {
  private constructor(private readonly moduleGateway: ModuleGateway) {}

  public static create(moduleGateway: ModuleGateway) {
    return new CreateModuleUsecase(moduleGateway);
  }

  public async execute({
    applicationModule,
  }: CreateModuleInputDTO): Promise<CreateModuleOutputDTO> {
    const newModule = Module.create(undefined, applicationModule);

    await this.moduleGateway.save(newModule);

    const output = this.presentOutput(newModule);

    return output;
  }

  private presentOutput(module: Module): CreateModuleOutputDTO {
    const output: CreateModuleOutputDTO = {
      id: module.id,
      applicationModule: module.applicationModule,
    };

    return output;
  }
}
