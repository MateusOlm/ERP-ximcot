import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindCashierSessionByIdInputDto = {
  id: string;
  branchForeignId: string;
  username: string;
};

export type FindCashierSessionByIdOutputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;

  payments: {
    id: string;
    totalValue: number;
    invoiceForeignId: string;
  }[];
  cashierTransactions: {
    id: string;
    instant: string;
    value: number;

    transactionType: {
      id: string;
      name: string;
      isIncome: boolean;
      isNegative: boolean;
    };
  }[];
  user: {
    id: string;
    username: string;
  };
};

export class FindCashierSessionByIdUsecase implements Usecase<
  FindCashierSessionByIdInputDto,
  FindCashierSessionByIdOutputDto
> {
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly cashierSessionGateway: CashierSessionGateway,
    private readonly userGateway: UserGateway,
  ) {}

  public static create(
    cashierSessionGateway: CashierSessionGateway,
    userGateway: UserGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindCashierSessionByIdUsecase(
      cashierSessionGateway,
      userGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id, branchForeignId, username }: FindCashierSessionByIdInputDto,
    authenticatedUsername?: string,
  ): Promise<FindCashierSessionByIdOutputDto> {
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
    cashierSession = await this.cashierSessionGateway.findById(
      id,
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
  ): FindCashierSessionByIdOutputDto {
    const output: FindCashierSessionByIdOutputDto = {
      id: cashierSession.id,
      openInstant: cashierSession.openInstant,
      closeInstant: cashierSession.closeInstant,
      money: cashierSession.money,
      payments: cashierSession.payments.map((payment) => ({
        id: payment.id,
        totalValue: payment.totalValue,
        invoiceForeignId: payment.invoiceForeignId,
      })),
      cashierTransactions: cashierSession.cashierTransaction.map(
        (cashierTransaction) => {
          const transactionType = cashierTransaction.transactionType;
          if (typeof transactionType === "string") {
            throw new Error("Cashier transaction type was not loaded");
          }

          return {
            id: cashierTransaction.id,
            instant: cashierTransaction.instant,
            value: cashierTransaction.value,
            transactionType: {
              id: transactionType.id,
              name: transactionType.name,
              isIncome: transactionType.isIncome,
              isNegative: transactionType.isNegative,
            },
          };
        },
      ),
      user: {
        id: cashierSession.user.id,
        username: cashierSession.user.username,
      },
    };

    return output;
  }
}
