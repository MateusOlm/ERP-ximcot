import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-session/cashier-session";

export type UpdateCashierSessionInputDto = {
  open: boolean;
};

export type UpdateCashierSessionOutputDto = {
  id: string;
  instant: string;
  open: boolean;
};

export class UpdateCashierSessionUsecase implements Usecase<
  UpdateCashierSessionInputDto,
  UpdateCashierSessionOutputDto
> {
  private constructor(private cashierSessionGateway: CashierSessionGateway) {}

  public static create(cashierSessionGateway: CashierSessionGateway) {
    return new UpdateCashierSessionUsecase(cashierSessionGateway);
  }

  async execute({
    open,
  }: UpdateCashierSessionInputDto): Promise<UpdateCashierSessionOutputDto> {
    const newCashierSession = CashierSession.create(undefined, undefined, open);

    await this.cashierSessionGateway.save(newCashierSession);

    const output = this.presentOutput(newCashierSession);

    return output;
  }

  private presentOutput(
    cashierSession: CashierSession,
  ): UpdateCashierSessionOutputDto {
    const output: UpdateCashierSessionOutputDto = {
      id: cashierSession.id,
      instant: cashierSession.instant,
      open: cashierSession.open,
    };

    return output;
  }
}
