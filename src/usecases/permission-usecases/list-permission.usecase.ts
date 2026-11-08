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

export class ListPermissionUsecase implements Usecase<
  ListPermissionInputDTO,
  ListPermissionOutputDTO
> {
  private constructor(private readonly permissionGateway: PermissionGateway) {}

  public static create(permissionGateway: PermissionGateway) {
    return new ListPermissionUsecase(permissionGateway);
  }

  public async execute(input: void): Promise<ListPermissionOutputDTO> {
    let permissions: Permission[];

    permissions = await this.permissionGateway.list();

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
