import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-session/cashier-session";

export type FindCashierSessionByIdInputDto = {
  id: string;
};

export type FindCashierSessionByIdOutputDto = {
  id: string;
  instant: string;
  open: boolean;
};

export class FindCashierSessionByIdUsecase implements Usecase<
  FindCashierSessionByIdInputDto,
  FindCashierSessionByIdOutputDto
> {
  private constructor(private cashierSessionGateway: CashierSessionGateway) {}

  public static create(cashierSessionGateway: CashierSessionGateway) {
    return new FindCashierSessionByIdUsecase(cashierSessionGateway);
  }

  async execute({
    id,
  }: FindCashierSessionByIdInputDto): Promise<FindCashierSessionByIdOutputDto> {
    let cashierSession: CashierSession;

    cashierSession = await this.cashierSessionGateway.findById(id);

    const output = this.presentOutput(cashierSession);

    return output;
  }

  private presentOutput(
    cashierSession: CashierSession,
  ): FindCashierSessionByIdOutputDto {
    const output: FindCashierSessionByIdOutputDto = {
      id: cashierSession.id,
      instant: cashierSession.instant,
      open: cashierSession.open,
    };

    return output;
  }
}
