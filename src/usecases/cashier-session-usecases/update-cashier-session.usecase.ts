import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-session/cashier-session";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateCashierSessionInputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
  userForeignId: string;
};

export type UpdateCashierSessionOutputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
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
    id,
    openInstant,
    closeInstant,
    userForeignId,
  }: UpdateCashierSessionInputDto): Promise<UpdateCashierSessionOutputDto> {
    const existSession = await this.cashierSessionGateway.findById(id);

    if (!existSession) {
      throw new ResourceNotFoundError("Not found a cashier session with the submitted id");
    }
    
    const newCashierSession = CashierSession.create(id, openInstant, closeInstant, userForeignId);

    await this.cashierSessionGateway.save(newCashierSession);

    const output = this.presentOutput(newCashierSession);

    return output;
  }

  private presentOutput(
    cashierSession: CashierSession,
  ): UpdateCashierSessionOutputDto {
    const output: UpdateCashierSessionOutputDto = {
      id: cashierSession.id,
      openInstant: cashierSession.openInstant,
      closeInstant: cashierSession.closeInstant,
      money: cashierSession.money,
    };

    return output;
  }
}
