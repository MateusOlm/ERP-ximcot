import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class UpdateModuleUsecase
  implements Usecase<UpdateModuleInputDTO, UpdateModuleOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly moduleGateway: ModuleGateway) {}

  public static create(
    moduleGateway: ModuleGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateModuleUsecase(moduleGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id, applicationModule }: UpdateModuleInputDTO,
    authenticatedUsername?: string,
  ): Promise<UpdateModuleOutputDTO> {
    const [existModule, permission] = await Promise.all([
      this.moduleGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Module.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
