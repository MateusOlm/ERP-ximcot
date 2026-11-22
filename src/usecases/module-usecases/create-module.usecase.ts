import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class CreateModuleUsecase
  implements Usecase<CreateModuleInputDTO, CreateModuleOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly moduleGateway: ModuleGateway) {}

  public static create(
    moduleGateway: ModuleGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateModuleUsecase(moduleGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { applicationModule }: CreateModuleInputDTO,
    authenticatedUsername?: string,
  ): Promise<CreateModuleOutputDTO> {
    const newModule = Module.create(undefined, applicationModule);

    const [permission] = await Promise.all([
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Module.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
