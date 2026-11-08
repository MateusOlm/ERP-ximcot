import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindLastCashierSessionByUserForeignIdInputDto = {
  userForeignId: string;
  branchForeignId: string;
};

export type FindLastCashierSessionByUserForeignIdOutputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
};

export class FindLastCashierSessionByUserForeignIdUsecase implements Usecase<
  FindLastCashierSessionByUserForeignIdInputDto,
  FindLastCashierSessionByUserForeignIdOutputDto
> {
  private constructor(private cashierSessionGateway: CashierSessionGateway) {}

  public static create(cashierSessionGateway: CashierSessionGateway) {
    return new FindLastCashierSessionByUserForeignIdUsecase(cashierSessionGateway);
  }

  async execute({
    userForeignId,
    branchForeignId
  }: FindLastCashierSessionByUserForeignIdInputDto): Promise<FindLastCashierSessionByUserForeignIdOutputDto> {
    let cashierSession: CashierSession;

    cashierSession = await this.cashierSessionGateway.findLastCashierByUsername(userForeignId, branchForeignId);

    if (!cashierSession) {
      throw new ResourceNotFoundError("Not found a cashier session with submitted id");
    }

    const output = this.presentOutput(cashierSession);

    return output;
  }

  private presentOutput(
    cashierSession: CashierSession,
  ): FindLastCashierSessionByUserForeignIdOutputDto {
    const output: FindLastCashierSessionByUserForeignIdOutputDto = {
      id: cashierSession.id,
      openInstant: cashierSession.openInstant,
      closeInstant: cashierSession.closeInstant,
      money: cashierSession.money,
    };

    return output;
  }
}
