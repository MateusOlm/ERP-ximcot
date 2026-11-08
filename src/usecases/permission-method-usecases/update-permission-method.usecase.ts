import { PermissionMethodGateway } from "@/domain/entities/access-module/permission-method/permission-method.gateway";
import { Usecase } from "../usecases";
import { PermissionMethod } from "@/domain/entities/access-module/permission-method/permission-method";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdatePermissionMethodInputDTO = {
  id: string;
  method: string;
};

export type UpdatePermissionMethodOutputDTO = {
  id: string;
  method: string;
};

export class UpdatePermissionMethodUsecase implements Usecase<
  UpdatePermissionMethodInputDTO,
  UpdatePermissionMethodOutputDTO
> {
  private constructor(
    private readonly permissionMethodGateway: PermissionMethodGateway,
  ) {}

  public static create(permissionMethodGateway: PermissionMethodGateway) {
    return new UpdatePermissionMethodUsecase(permissionMethodGateway);
  }

  public async execute({
    id,
    method,
  }: UpdatePermissionMethodInputDTO): Promise<UpdatePermissionMethodOutputDTO> {

    const existPermissionMethod = await this.permissionMethodGateway.findById(id);

    if (!existPermissionMethod) {
      throw new ResourceNotFoundError("Not found a permission method with submitted id");
    }

    const updatedPermissionMethod = PermissionMethod.create(id, method);

    await this.permissionMethodGateway.update(updatedPermissionMethod);

    const output = this.presentOutput(updatedPermissionMethod);

    return output;
  }

  private presentOutput(
    permissionMethod: PermissionMethod,
  ): UpdatePermissionMethodOutputDTO {
    const output: UpdatePermissionMethodOutputDTO = {
      id: permissionMethod.id,
      method: permissionMethod.method,
    };

    return output;
  }
}
