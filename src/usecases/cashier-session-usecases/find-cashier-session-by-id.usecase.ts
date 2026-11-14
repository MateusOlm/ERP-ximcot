import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindCashierSessionByIdInputDto = {
  id: string;
  branchForeignId: string;
  username: string;
};

export type FindCashierSessionByIdOutputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
};

export class FindCashierSessionByIdUsecase implements Usecase<
  FindCashierSessionByIdInputDto,
  FindCashierSessionByIdOutputDto
> {
  private constructor(
      private readonly cashierSessionGateway: CashierSessionGateway,
      private readonly userGateway: UserGateway,
    ) {}
  
    public static create(
      cashierSessionGateway: CashierSessionGateway,
      userGateway: UserGateway,
    ) {
      return new FindCashierSessionByIdUsecase(
        cashierSessionGateway,
        userGateway,
      );
    }

  async execute({
    id,
    branchForeignId,
    username
  }: FindCashierSessionByIdInputDto): Promise<FindCashierSessionByIdOutputDto> {
    let cashierSession: CashierSession;

    const user = await this.userGateway.findByUsername(username);
    if (!user) throw new ResourceNotFoundError("User not found");
    cashierSession = await this.cashierSessionGateway.findById(id, branchForeignId, user.id);

    if (!cashierSession) {
      throw new ResourceNotFoundError("Not found a cashier session with submitted id");
    }

    const output = this.presentOutput(cashierSession);

    return output;
  }

  private presentOutput(
    cashierSession: CashierSession,
  ): FindCashierSessionByIdOutputDto {
    const output: FindCashierSessionByIdOutputDto = {
      id: cashierSession.id,
      openInstant: cashierSession.openInstant,
      closeInstant: cashierSession.closeInstant,
      money: cashierSession.money,
    };

    return output;
  }
}
