import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { Usecase } from "../usecases";
import { Permission } from "@/domain/entities/access-module/permission/permission";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindPermissionByIdInputDTO = {
  userForeignId: string;
  moduleForeignId: string;
  permissionMethodForeignId: string;
};

export type FindPermissionByIdOutputDTO = {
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

export class FindPermissionUsecase
  implements Usecase<FindPermissionByIdInputDTO, FindPermissionByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly permissionGateway: PermissionGateway) {}

  public static create(
    permissionGateway: PermissionGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindPermissionUsecase(permissionGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      userForeignId,
      moduleForeignId,
      permissionMethodForeignId,
    }: FindPermissionByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindPermissionByIdOutputDTO> {
    let permission: Permission;

    let hasPermission: boolean;
    [permission, hasPermission] = await Promise.all([
      this.permissionGateway.findByForeignIds(
        userForeignId,
        moduleForeignId,
        permissionMethodForeignId,
      ),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Permission.moduleName,
        "GET",
      ),
    ]);

    if (!hasPermission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!permission) {
      throw new ResourceNotFoundError(
        "Not found a user with submitted permission",
      );
    }

    const output = this.presentOutput(permission);

    return output;
  }

  private presentOutput(permission: Permission): FindPermissionByIdOutputDTO {
    const output: FindPermissionByIdOutputDTO = {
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
