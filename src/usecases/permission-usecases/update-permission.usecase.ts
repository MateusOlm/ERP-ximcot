import { PermissionGateway } from "@/domain/entities/permission/permission.gateway";
import { Usecase } from "../usecases";
import { Permission } from "@/domain/entities/permission/permission";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdatePermissionInputDTO = {
  userForeignId: string;
  moduleForeignId: string;
  permissionMethodForeignId: string;
  isEnable: boolean;
};

export type UpdatePermissionOutputDTO = {
  userForeignId: string;
  moduleForeignId: string;
  permissionMethodForeignId: string;
  isEnable: boolean;
};

export class UpdatePermissionUsecase implements Usecase<
  UpdatePermissionInputDTO,
  UpdatePermissionOutputDTO
> {
  private constructor(private readonly permissionGateway: PermissionGateway) {}

  public static create(permissionGateway: PermissionGateway) {
    return new UpdatePermissionUsecase(permissionGateway);
  }

  public async execute({
    userForeignId,
    moduleForeignId,
    permissionMethodForeignId,
    isEnable,
  }: UpdatePermissionInputDTO): Promise<UpdatePermissionOutputDTO> {
    const existPermission = this.permissionGateway.findByForeignIds(
      userForeignId,
      moduleForeignId,
      permissionMethodForeignId,
    );

    if (!existPermission) {
      throw new ResourceNotFoundError(
        "Not found a user with submitted permission",
      );
    }

    const updatedPermission = Permission.create(
      userForeignId,
      moduleForeignId,
      permissionMethodForeignId,
      isEnable,
    );

    await this.permissionGateway.update(updatedPermission);

    const output = this.presentOutput(updatedPermission);

    return output;
  }

  private presentOutput(permission: Permission): UpdatePermissionOutputDTO {
    const output: UpdatePermissionOutputDTO = {
      userForeignId: permission.userForeignId,
      moduleForeignId: permission.moduleForeignId,
      permissionMethodForeignId: permission.permissionMethodForeignId,
      isEnable: permission.isEnable,
    };

    return output;
  }
}
