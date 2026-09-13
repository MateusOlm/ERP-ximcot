import { PermissionMethodGateway } from "@/domain/entities/permission-method/permission-method.gateway";
import { Usecase } from "../usecases";
import { PermissionMethod } from "@/domain/entities/permission-method/permission-method";

export type UpdatePermissionMethodInputDTO = {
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
    method,
  }: UpdatePermissionMethodInputDTO): Promise<UpdatePermissionMethodOutputDTO> {
    const updatedPermissionMethod = PermissionMethod.create(undefined, method);

    await this.permissionMethodGateway.save(updatedPermissionMethod);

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
