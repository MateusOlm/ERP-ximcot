import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-session/cashier-session";

export type CreateCashierSessionInputDto = {
  open: boolean;
};

export type CreateCashierSessionOutputDto = {
  id: string;
  instant: string;
  open: boolean;
};

export class CreateCashierSessionUsecase implements Usecase<
  CreateCashierSessionInputDto,
  CreateCashierSessionOutputDto
> {
  private constructor(private cashierSessionGateway: CashierSessionGateway) {}

  public static create(cashierSessionGateway: CashierSessionGateway) {
    return new CreateCashierSessionUsecase(cashierSessionGateway);
  }

  async execute({
    open,
  }: CreateCashierSessionInputDto): Promise<CreateCashierSessionOutputDto> {
    const newCashierSession = CashierSession.create(undefined, undefined, open);

    await this.cashierSessionGateway.save(newCashierSession);

    const output = this.presentOutput(newCashierSession);

    return output;
  }

  private presentOutput(
    cashierSession: CashierSession,
  ): CreateCashierSessionOutputDto {
    const output: CreateCashierSessionOutputDto = {
      id: cashierSession.id,
      instant: cashierSession.instant,
      open: cashierSession.open,
    };

    return output;
  }
}
