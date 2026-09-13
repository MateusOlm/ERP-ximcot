import { ModuleGateway } from "@/domain/entities/module/module.gateway";
import { Usecase } from "../usecases";
import { Module } from "@/domain/entities/module/module";

export type UpdateModuleInputDTO = {
  applicationModule: string;
};

export type UpdateModuleOutputDTO = {
  id: string;
  applicationModule: string;
};

export class UpdateModuleUsecase implements Usecase<
  UpdateModuleInputDTO,
  UpdateModuleOutputDTO
> {
  private constructor(private readonly moduleGateway: ModuleGateway) {}

  public static create(moduleGateway: ModuleGateway) {
    return new UpdateModuleUsecase(moduleGateway);
  }

  public async execute({
    applicationModule,
  }: UpdateModuleInputDTO): Promise<UpdateModuleOutputDTO> {
    const updatedModule = Module.create(undefined, applicationModule);

    await this.moduleGateway.update(updatedModule);

    const output = this.presentOutput(updatedModule);

    return output;
  }

  private presentOutput(module: Module): UpdateModuleOutputDTO {
    const output: UpdateModuleOutputDTO = {
      id: module.id,
      applicationModule: module.applicationModule,
    };

    return output;
  }
}
