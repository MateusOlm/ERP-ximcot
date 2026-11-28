import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/access-module/user/user";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindUserByUsernameInputDto = {
  username: string;
};

export type FindUserByUsernameOutputDto = {
  id: string;
  username: string;
  document: string | null;
  email: string | null;
  telephone: string | null;
  permissions: {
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
  employments: {
    isEnable: boolean;
    branch: {
      id: string;
      name: string;
    };
  }[];
};

export class FindUserByUsernameUsecase
  implements Usecase<FindUserByUsernameInputDto, FindUserByUsernameOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private userGateway: UserGateway) {}

  public static create(
    userGateway: UserGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindUserByUsernameUsecase(userGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { username }: FindUserByUsernameInputDto,
    authenticatedUsername?: string,
  ): Promise<FindUserByUsernameOutputDto> {
    let user: User;

    let permission: boolean;
    [user, permission] = await Promise.all([
      this.userGateway.findByUsername(username),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        User.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!user) {
      throw new ResourceNotFoundError(
        "Not found a user with submitted username",
      );
    }

    const output = this.presentOutput(user);

    return output;
  }

  private presentOutput(user: User): FindUserByUsernameOutputDto {
    const output: FindUserByUsernameOutputDto = {
      id: user.id,
      username: user.username,
      document: user.document,
      email: user.email,
      telephone: user.telephone,
      permissions: user.permissions.map((permission) => {
        return {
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
      employments: user.employments.map((employment) => {
        return {
          isEnable: employment.isEnable,
          branch: {
            id: employment.branch.id,
            name: employment.branch.name,
          },
        };
      }),
    };

    return output;
  }

  async executeById(
    { id }: { id: string },
    authenticatedUsername?: string,
  ): Promise<FindUserByUsernameOutputDto> {
    const [permissionAwaitedResult, permission] = await Promise.all([
      this.userGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        User.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const user = permissionAwaitedResult.find((user) => user.id === id);
    if (!user)
      throw new ResourceNotFoundError("Not found a user with submitted id");
    return this.presentOutput(user);
  }
}
