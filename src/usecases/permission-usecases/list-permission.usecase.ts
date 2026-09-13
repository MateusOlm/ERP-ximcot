import { PermissionGateway } from "@/domain/entities/permission/permission.gateway";
import { Usecase } from "../usecases";
import { Permission } from "@/domain/entities/permission/permission";

export type ListPermissionInputDTO = void;

export type ListPermissionOutputDTO = {
  permissions: {
    userForeignId: string;
    moduleForeignId: string;
    permissionMethodForeignId: string;
    isEnable: boolean;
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
          moduleForeignId: permission.moduleForeignId,
          permissionMethodForeignId: permission.permissionMethodForeignId,
          isEnable: permission.isEnable,
        };
      }),
    };
  }
}
