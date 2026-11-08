import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";
import { Usecase } from "../usecases";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";

export type ListPermissionMethodInputDTO = void;

export type ListPermissionMethodOutputDTO = {
  permissionMethods: { id: string; method: string }[];
};

export class ListPermissionMethodUsecase implements Usecase<
  ListPermissionMethodInputDTO,
  ListPermissionMethodOutputDTO
> {
  private constructor(
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(permissionMethodGateway: PermissionMethodGateway) {
    return new ListPermissionMethodUsecase(permissionMethodGateway);
  }

  public async execute(input: void): Promise<ListPermissionMethodOutputDTO> {
    let permissionMethods: PermissionMethod[];

    permissionMethods = await this.permissionMethodGateway.list();

    const output = this.presentOutput(permissionMethods);

    return output;
  }

  private presentOutput(
    permissionMethods: PermissionMethod[],
  ): ListPermissionMethodOutputDTO {
    return {
      permissionMethods: permissionMethods.map((permission) => {
        return {
          id: permission.id,
          method: permission.method,
        };
      }),
    };
  }
}
