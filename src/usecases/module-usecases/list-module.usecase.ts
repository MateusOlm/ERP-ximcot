import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { ModuleGateway } from "@/domain/entities/access-module/module/module.gateway";
import { Usecase } from "../usecases";
import { Module } from "@/domain/entities/access-module/module/module";

export type ListOrderItemInputDTO = void;

export type ListModuleOutputDTO = {
  modules: { id: string; applicationModule: string }[];
};

export class ListModuleUsecase
  implements Usecase<ListOrderItemInputDTO, ListModuleOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly moduleGateway: ModuleGateway) {}

  public static create(
    moduleGateway: ModuleGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListModuleUsecase(moduleGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    input: void,
    authenticatedUsername?: string,
  ): Promise<ListModuleOutputDTO> {
    let modules: Module[];

    let permission: boolean;
    [modules, permission] = await Promise.all([
      this.moduleGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Module.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
