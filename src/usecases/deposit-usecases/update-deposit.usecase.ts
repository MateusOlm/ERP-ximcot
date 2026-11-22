import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";

export type UpdateDepositInputDto = {
  id: string;
  name: string;
  branchForeignId: string;
};

export type UpdateDepositOutputDto = {
  id: string;
  name: string;
};

export class UpdateDepositUsecase
  implements Usecase<UpdateDepositInputDto, UpdateDepositOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly depositGateway: DepositGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    depositGateway: DepositGateway,
    branchGateway: BranchGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdateDepositUsecase(depositGateway, branchGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { id, name, branchForeignId }: UpdateDepositInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateDepositOutputDto> {
    const [existDeposit, branch, permission] = await Promise.all([
      this.depositGateway.findById(id, branchForeignId),
      this.branchGateway.findById(branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Deposit.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existDeposit || !branch) {
      throw new ResourceNotFoundError(
        "Not found a deposit or a branch with submitted id",
      );
    }

    const updatedDeposit = Deposit.create(id, name, branch);

    await this.depositGateway.update(updatedDeposit);

    const output = this.presentOutput(updatedDeposit);

    return output;
  }

  private presentOutput(deposit: Deposit): UpdateDepositOutputDto {
    const output: UpdateDepositOutputDto = {
      id: deposit.id,
      name: deposit.name,
    };

    return output;
  }
}
