import { ModuleGateway } from "@/domain/entities/access-module/module/module.gateway";
import { Usecase } from "../usecases";
import { Module } from "@/domain/entities/access-module/module/module";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateModuleInputDTO = {
  id: string;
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
    id,
    applicationModule,
  }: UpdateModuleInputDTO): Promise<UpdateModuleOutputDTO> {
    const existModule = await this.moduleGateway.findById(id);

    if (!existModule) {
      throw new ResourceNotFoundError("Not found a module with submitted id");
    }

    const updatedModule = Module.create(id, applicationModule);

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
