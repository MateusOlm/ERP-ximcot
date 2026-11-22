import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/access-module/user/user";

export type ListUserInputDto = void;

export type ListUserOutputDto = {
  users: {
    id: string;
    username: string;
    document: string;
    email: string;
    telephone: string;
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
  }[];
};

export class ListUserUsecase
  implements Usecase<ListUserInputDto, ListUserOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private userGateway: UserGateway) {}

  public static create(
    userGateway: UserGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListUserUsecase(userGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    input: ListUserInputDto,
    authenticatedUsername?: string,
  ): Promise<ListUserOutputDto> {
    let users: User[];

    let permission: boolean;
    [users, permission] = await Promise.all([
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

    const output = this.presentOutput(users);

    return output;
  }

  private presentOutput(users: User[]): ListUserOutputDto {
    return {
      users: users.map((user) => {
        return {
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
      }),
    };
  }
}
