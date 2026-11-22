import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ModuleGateway } from "@/domain/entities/access-module/module/module.gateway";
import { Usecase } from "../usecases";
import { Module } from "@/domain/entities/access-module/module/module";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindModuleByIdInputDTO = {
  id: string;
};

export type FindModuleByIdOutputDTO = {
  id: string;
  applicationModule: string;
};

export class FindModuleByIdUsecase
  implements Usecase<FindModuleByIdInputDTO, FindModuleByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly moduleGateway: ModuleGateway) {}

  public static create(
    moduleGateway: ModuleGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindModuleByIdUsecase(moduleGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id }: FindModuleByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindModuleByIdOutputDTO> {
    let module: Module;

    let permission: boolean;
    [module, permission] = await Promise.all([
      this.moduleGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Module.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!module) {
      throw new ResourceNotFoundError("Not found a module with submitted id");
    }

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
