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
      company: {
        id: string;
        name: string;
        root: string;
      };
    }[];
  }[];
};

export class ListUserUsecase implements Usecase<
  ListUserInputDto,
  ListUserOutputDto
> {
  private constructor(private userGateway: UserGateway) {}

  public static create(userGateway: UserGateway) {
    return new ListUserUsecase(userGateway);
  }

  async execute(input: ListUserInputDto): Promise<ListUserOutputDto> {
    let users: User[];

    users = await this.userGateway.list();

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
              company: {
                id: employment.company.id,
                name: employment.company.name,
                root: employment.company.root,
              },
            };
          }),
        };
      }),
    };
  }
}
