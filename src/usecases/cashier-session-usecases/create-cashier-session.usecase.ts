import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { CashierSessionGateway } from "@/domain/entities/cashier-module/cashier-session/cashier-session.gateway";
import { Usecase } from "../usecases";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { UserGateway } from "@/domain/entities/access-module/user/user.gateway";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type CreateCashierSessionInputDto = {
  money: number;
  branchForeignId: string;
  username: string;
};

export type CreateCashierSessionOutputDto = {
  id: string;
  openInstant: string;
  closeInstant: string | null;
  money: number;
};

export class CreateCashierSessionUsecase
  implements
    Usecase<CreateCashierSessionInputDto, CreateCashierSessionOutputDto>
{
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
    const usecase = new CreateCashierSessionUsecase(
      cashierSessionGateway,
      userGateway,
      branchGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { money, branchForeignId, username }: CreateCashierSessionInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateCashierSessionOutputDto> {
    const [branch, user, permission] = await Promise.all([
      this.branchGateway.findById(branchForeignId),
      this.userGateway.findByUsername(username),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        CashierSession.moduleName,
        "POST",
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

    const existSession =
      await this.cashierSessionGateway.findLastCashierByUsername(
        user.username,
        branchForeignId,
      );

    if (existSession && !existSession.closeInstant) {
      throw new ResourceAlreadyExistError(
        "Already exist cashier session with submitted user",
      );
    }

    const newCashierSession = CashierSession.create(
      undefined,
      undefined,
      null,
      money,
      [],
      [],
      branch,
      user,
    );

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
