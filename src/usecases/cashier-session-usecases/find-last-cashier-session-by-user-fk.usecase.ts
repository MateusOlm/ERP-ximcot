import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindLastCashierSessionByUserForeignIdInputDto = {
  username: string;
  branchForeignId: string;
};

export type FindLastCashierSessionByUserForeignIdOutputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
};

export class FindLastCashierSessionByUserForeignIdUsecase
  implements
    Usecase<
      FindLastCashierSessionByUserForeignIdInputDto,
      FindLastCashierSessionByUserForeignIdOutputDto
    >
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private cashierSessionGateway: CashierSessionGateway,
    private userGateway: UserGateway,
  ) {}

  public static create(
    cashierSessionGateway: CashierSessionGateway,
    userGateway: UserGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindLastCashierSessionByUserForeignIdUsecase(
      cashierSessionGateway,
      userGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      username,
      branchForeignId,
    }: FindLastCashierSessionByUserForeignIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindLastCashierSessionByUserForeignIdOutputDto> {
    let cashierSession: CashierSession;

    const [user, permission] = await Promise.all([
      this.userGateway.findByUsername(username),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        CashierSession.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }
    if (!user) throw new ResourceNotFoundError("User not found");
    cashierSession = await this.cashierSessionGateway.findLastCashierByUsername(
      user.username,
      branchForeignId,
    );

    if (!cashierSession) {
      throw new ResourceNotFoundError(
        "Not found a cashier session with submitted id",
      );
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
