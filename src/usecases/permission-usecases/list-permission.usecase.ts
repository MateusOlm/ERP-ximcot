import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { Usecase } from "../usecases";
import { Permission } from "@/domain/entities/access-module/permission/permission";

export type ListPermissionInputDTO = void;

export type ListPermissionOutputDTO = {
  permissions: {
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
  }[];
};

export class ListPermissionUsecase
  implements Usecase<ListPermissionInputDTO, ListPermissionOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly permissionGateway: PermissionGateway) {}

  public static create(
    permissionGateway: PermissionGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListPermissionUsecase(permissionGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    input: void,
    authenticatedUsername?: string,
  ): Promise<ListPermissionOutputDTO> {
    let permissions: Permission[];

    let permission: boolean;
    [permissions, permission] = await Promise.all([
      this.permissionGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Permission.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(permissions);

    return output;
  }

  private presentOutput(permissions: Permission[]): ListPermissionOutputDTO {
    return {
      permissions: permissions.map((permission) => {
        return {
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
      }),
    };
  }
}
