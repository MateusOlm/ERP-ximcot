import { CashierSessionGateway } from "@/domain/entities/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-session/cashier-session";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { UserGateway } from "@/domain/entities/user/user.gateway";
import { BranchGateway } from "@/domain/entities/branch/branch.gateway";

export type UpdateCashierSessionInputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
  userForeignId: string;
  branchForeignId: string;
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
 private constructor(
     private readonly cashierSessionGateway: CashierSessionGateway,
     private readonly userGateway: UserGateway,
     private readonly branchGateway: BranchGateway,
   ) {}
 
   public static create(
     cashierSessionGateway: CashierSessionGateway,
     userGateway: UserGateway,
     branchGateway: BranchGateway,
   ) {
     return new UpdateCashierSessionUsecase(
       cashierSessionGateway,
       userGateway,
       branchGateway,
     );
   }

  async execute({
    id,
    openInstant,
    closeInstant,
    money,
    userForeignId,
    branchForeignId
  }: UpdateCashierSessionInputDto): Promise<UpdateCashierSessionOutputDto> {
    const [branch, user, existSession] = await Promise.all([
      this.branchGateway.findById(branchForeignId),
      this.userGateway.findById(userForeignId),
      this.cashierSessionGateway.findByUserForeignId(userForeignId, branchForeignId),
    ]);

    if (!branch || !user) {
      throw new ResourceNotFoundError("Not found a branch or a user with submitted id");
    }

    if (!existSession) {
      throw new ResourceNotFoundError("Not found a cashier session with the submitted id");
    }
    
    const newCashierSession = CashierSession.create(id, openInstant, closeInstant, money, [], branch, user);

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
