import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { Usecase } from "../usecases";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { ModuleGateway } from "@/domain/entities/access-module/module/module.gateway";
import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";

export type CreatePermissionInputDTO = {
  userForeignId: string;
  moduleForeignId: string;
  permissionMethodForeignId: string;
  isEnable: boolean;
};

export type CreatePermissionOutputDTO = {
  userForeignId: string;
  isEnable: boolean;
  module: {
    id: string;
    applicationModule: string;
  };
  permissionMethod: {
    id: string;
    method: string;
  };
};

export class CreatePermissionUsecase
  implements Usecase<CreatePermissionInputDTO, CreatePermissionOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly permissionGateway: PermissionGateway,
    private readonly moduleGateway: ModuleGateway,
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(
    permissionGateway: PermissionGateway,
    moduleGateway: ModuleGateway,
    permissionMethodGateway: PermissionMethodGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreatePermissionUsecase(
      permissionGateway,
      moduleGateway,
      permissionMethodGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      userForeignId,
      moduleForeignId,
      permissionMethodForeignId,
      isEnable,
    }: CreatePermissionInputDTO,
    authenticatedUsername?: string,
  ): Promise<CreatePermissionOutputDTO> {
    const [existPermission, module, permissionMethod, permission] =
      await Promise.all([
        this.permissionGateway.findByForeignIds(
          userForeignId,
          moduleForeignId,
          permissionMethodForeignId,
        ),
        this.moduleGateway.findById(moduleForeignId),
        this.permissionMethodGateway.findById(permissionMethodForeignId),
        this.authorizationGateway.canAccessModule(
          authenticatedUsername ?? "",
          Permission.moduleName,
          "POST",
        ),
      ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (existPermission) {
      throw new ResourceAlreadyExistError(
        "Already exists a user with the submitted permission",
      );
    }

    const newPermission = Permission.create(
      userForeignId,
      isEnable,
      module,
      permissionMethod,
    );

    await this.permissionGateway.save(newPermission);

    const output = this.presentOutput(newPermission);

    return output;
  }

  private presentOutput(permission: Permission): CreatePermissionOutputDTO {
    const output: CreatePermissionOutputDTO = {
      userForeignId: permission.userForeignId,
      isEnable: permission.isEnable,
      module: {
        id: permission.module.id,
        applicationModule: permission.module.applicationModule,
      },
      permissionMethod: {
        id: permission.permissionMethod.id,
        method: permission.permissionMethod.method,
      },
    };

    return output;
  }
}
