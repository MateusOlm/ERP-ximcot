import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-session/cashier-session";

export type ListCashierSessionInputDto = void;

export type ListCashierSessionOutputDto = {
  cashierSessions: {
    id: string;
    instant: string;
    open: boolean;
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
    input: ListCashierSessionInputDto,
  ): Promise<ListCashierSessionOutputDto> {
    let cashierSessions: CashierSession[];

    cashierSessions = await this.cashierSessionGateway.list();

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
          instant: cashierSession.instant,
          open: cashierSession.open,
        };
      }),
    };
  }
}
