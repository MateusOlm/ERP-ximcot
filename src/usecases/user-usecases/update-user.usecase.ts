import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/access-module/user/user";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { EncryptPassword } from "@/infrastructure/security/encrypt-password";

export type UpdateUserInputDto = {
  id: string;
  username: string;
  document?: string | null;
  email?: string | null;
  telephone?: string | null;
  password: string;
};

export type UpdateUserOutputDto = {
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

export class UpdateUserUsecase
  implements Usecase<UpdateUserInputDto, UpdateUserOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private userGateway: UserGateway,
    private encryptPassword: EncryptPassword,
  ) {}

  public static create(
    userGateway: UserGateway,
    encryptPassword: EncryptPassword,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateUserUsecase(userGateway, encryptPassword);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id, username, document = null, email = null, telephone = null, password }: UpdateUserInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateUserOutputDto> {
    const [permissionAwaitedResult, permission] = await Promise.all([
      this.userGateway.list(),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        User.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const existUser = permissionAwaitedResult.find((user) => user.id === id);

    if (!existUser) {
      throw new ResourceNotFoundError(
        "Not found a user with submitted username",
      );
    }

    const encryptedPassword = password
      ? await this.encryptPassword.encrypt(password)
      : existUser.password;

    const updatedUser = User.create(
      id,
      username,
      document,
      email,
      telephone,
      encryptedPassword,
      existUser.permissions,
      existUser.employments,
    );

    await this.userGateway.update(updatedUser);

    const output = this.presentOutput(updatedUser);

    return output;
  }

  private presentOutput(user: User): UpdateUserOutputDto {
    const output: UpdateUserOutputDto = {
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
}
