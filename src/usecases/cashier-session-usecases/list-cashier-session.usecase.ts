import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";

export type ListCashierSessionInputDto = {
  branchForeignId: string;
};

export type ListCashierSessionOutputDto = {
  cashierSessions: {
    id: string;
    openInstant: string;
    closeInstant: string | null;
    money: number;
  }[];
};

export class ListCashierSessionUsecase implements Usecase<
  ListCashierSessionInputDto,
  ListCashierSessionOutputDto
> {
  private constructor(private cashierSessionGateway: CashierSessionGateway) {}

  public static create(cashierSessionGateway: CashierSessionGateway) {
    return new ListCashierSessionUsecase(cashierSessionGateway);
  }

  async execute(
    {
      branchForeignId
    }: ListCashierSessionInputDto,
  ): Promise<ListCashierSessionOutputDto> {
    let cashierSessions: CashierSession[];

    cashierSessions = await this.cashierSessionGateway.list(branchForeignId);

    const output = this.presentOutput(cashierSessions);

    return output;
  }

  private presentOutput(
    cashierSessions: CashierSession[],
  ): ListCashierSessionOutputDto {
    return {
      cashierSessions: cashierSessions.map((cashierSession) => {
        return {
          id: cashierSession.id,
          openInstant: cashierSession.openInstant,
          closeInstant: cashierSession.closeInstant,
          money: cashierSession.money,
        };
      }),
    };
  }
}
