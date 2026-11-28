import { validateListQuery } from "@/domain/list-query";
import { CashierSessionListFilters } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";

export type ListCashierSessionInputDto = CashierSessionListFilters & {
  branchForeignId: string;
};

export type ListCashierSessionOutputDto = {
  cashierSessions: {
    id: string;
    openInstant: string;
    closeInstant: string | null;
    money: number;
    user: {
      id: string;
      username: string;
    };
  }[];
};

export class ListCashierSessionUsecase implements Usecase<
  ListCashierSessionInputDto,
  ListCashierSessionOutputDto
> {
  private authorizationGateway!: PermissionGateway;
  private constructor(private cashierSessionGateway: CashierSessionGateway) {}

  public static create(
    cashierSessionGateway: CashierSessionGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListCashierSessionUsecase(cashierSessionGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { branchForeignId, ...filters }: ListCashierSessionInputDto,

    authenticatedUsername?: string,
  ): Promise<ListCashierSessionOutputDto> {
    validateListQuery(filters);
    let cashierSessions: CashierSession[];

    let permission: boolean;
    [cashierSessions, permission] = await Promise.all([
      this.cashierSessionGateway.list(branchForeignId, filters),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        CashierSession.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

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
          user: {
            id: cashierSession.user.id,
            username: cashierSession.user.username,
          },
        };
      }),
    };
  }
}
