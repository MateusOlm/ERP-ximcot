import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/access-module/user/user";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { EncryptPassword } from "@/infrastructure/security/encrypt-password";

export type CreateUserInputDto = {
  username: string;
  document?: string | null;
  email?: string | null;
  telephone?: string | null;
  password: string;
};

export type CreateUserOutputDto = {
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

export class CreateUserUsecase
  implements Usecase<CreateUserInputDto, CreateUserOutputDto>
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
    const usecase = new CreateUserUsecase(userGateway, encryptPassword);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { username, document = null, email = null, telephone = null, password }: CreateUserInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateUserOutputDto> {
    const [existUser, permission] = await Promise.all([
      this.userGateway.findByUsername(username),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        User.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (existUser) {
      throw new ResourceAlreadyExistError(
        "Already exists a user with the submitted username",
      );
    }

    const encryptedPassword = await this.encryptPassword.encrypt(password);

    const newUser = User.create(
      undefined,
      username,
      document,
      email,
      telephone,
      encryptedPassword,
      [],
      [],
    );

    await this.userGateway.save(newUser);

    const output = this.presentOutput(newUser);

    return output;
  }

  private presentOutput(user: User): CreateUserOutputDto {
    const output: CreateUserOutputDto = {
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
