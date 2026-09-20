import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-session/cashier-session";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateCashierSessionInputDto = {
  money: number;
  userForeignId: string;
};

export type CreateCashierSessionOutputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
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
    money,
    userForeignId,
  }: CreateCashierSessionInputDto): Promise<CreateCashierSessionOutputDto> {

    const existSession = await this.cashierSessionGateway.findByUserForeignId(userForeignId);

    if (!existSession.closeInstant) {
      throw new ResourceAlreadyExistError("Already exist cashier session with submitted user");
    }
    
    const newCashierSession = CashierSession.create(undefined, undefined, null, money, userForeignId);

    await this.cashierSessionGateway.save(newCashierSession);

    const output = this.presentOutput(newCashierSession);

    return output;
  }

  private presentOutput(
    cashierSession: CashierSession,
  ): CreateCashierSessionOutputDto {
    const output: CreateCashierSessionOutputDto = {
      id: cashierSession.id,
      openInstant: cashierSession.openInstant,
      closeInstant: cashierSession.closeInstant,
      money: cashierSession.money,
    };

    return output;
  }
}
