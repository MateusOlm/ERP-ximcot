import { UserGateway } from "@/domain/entities/user/user.gateway";
import { Usecase } from "../usecases";
import { User } from "@/domain/entities/user/user";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindUserByUsernameInputDto = {
  username: string;
};

export type FindUserByUsernameOutputDto = {
  username: string;
  document: string;
  email: string;
  telephone: string;
};

export class FindUserByUsernameUsecase implements Usecase<
  FindUserByUsernameInputDto,
  FindUserByUsernameOutputDto
> {
  private constructor(private userGateway: UserGateway) {}

  public static create(userGateway: UserGateway) {
    return new FindUserByUsernameUsecase(userGateway);
  }

  async execute({
    username,
  }: FindUserByUsernameInputDto): Promise<FindUserByUsernameOutputDto> {
    let user: User;

    user = await this.userGateway.findByUsername(username);

    if (!user) {
      throw new ResourceNotFoundError("Not found a user with submitted username");
    }

    const output = this.presentOutput(user);

    return output;
  }

  private presentOutput(user: User): FindUserByUsernameOutputDto {
    const output: FindUserByUsernameOutputDto = {
      username: user.username,
      document: user.document,
      email: user.email,
      telephone: user.telephone,
    };

    return output;
  }
}
