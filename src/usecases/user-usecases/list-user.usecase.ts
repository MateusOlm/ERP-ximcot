import { UserGateway } from "@/domain/entities/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/user/user";

export type ListUserInputDto = void;

export type ListUserOutputDto = {
  users: {
    username: string;
    document: string;
    email: string;
    telephone: string;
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
          username: user.username,
          document: user.document,
          email: user.email,
          telephone: user.telephone,
        };
      }),
    };
  }
}
