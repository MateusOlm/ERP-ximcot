import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";

export type UpdateCashierSessionInputDto = {
  id: string;
  money: number;
  addCloseInstat: boolean;
  username: string;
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
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly cashierSessionGateway: CashierSessionGateway,
    private readonly userGateway: UserGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    cashierSessionGateway: CashierSessionGateway,
    userGateway: UserGateway,
    branchGateway: BranchGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateCashierSessionUsecase(
      cashierSessionGateway,
      userGateway,
      branchGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    {
      id,
      money,
      addCloseInstat,
      username,
      branchForeignId,
    }: UpdateCashierSessionInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateCashierSessionOutputDto> {
    const [branch, user, permission] = await Promise.all([
      this.branchGateway.findById(branchForeignId),
      this.userGateway.findByUsername(username),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        CashierSession.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!branch || !user) {
      throw new ResourceNotFoundError(
        "Not found a branch or a user with submitted id",
      );
    }

    const existSession = await this.cashierSessionGateway.findById(
      id,
      branchForeignId,
      user.id,
    );

    if (!existSession) {
      throw new ResourceNotFoundError(
        "Not found a cashier session with the submitted id",
      );
    }

    const newCashierSession = CashierSession.create(
      id,
      existSession.openInstant,
      addCloseInstat ? new Date().toISOString() : existSession.closeInstant,
      money,
      [],
      existSession.cashierTransaction,
      branch,
      user,
    );

    await this.cashierSessionGateway.update(newCashierSession);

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
