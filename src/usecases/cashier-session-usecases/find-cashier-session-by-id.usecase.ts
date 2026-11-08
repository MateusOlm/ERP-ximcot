import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindCashierSessionByIdInputDto = {
  id: string;
  branchForeignId: string;
  userForeignId: string;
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
    ) {}
  
    public static create(
      cashierSessionGateway: CashierSessionGateway,
    ) {
      return new FindCashierSessionByIdUsecase(
        cashierSessionGateway,
      );
    }

  async execute({
    id,
    branchForeignId,
    userForeignId
  }: FindCashierSessionByIdInputDto): Promise<FindCashierSessionByIdOutputDto> {
    let cashierSession: CashierSession;

    cashierSession = await this.cashierSessionGateway.findById(id, branchForeignId, userForeignId);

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
