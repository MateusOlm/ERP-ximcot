import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type CreateDepositInputDto = {
  name: string;
  branchForeignId: string;
};

export type CreateDepositOutputDto = {
  id: string;
  name: string;
};

export class CreateDepositUsecase
  implements Usecase<CreateDepositInputDto, CreateDepositOutputDto>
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
    const usecase = new CreateDepositUsecase(depositGateway, branchGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  async execute(
    { name, branchForeignId }: CreateDepositInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateDepositOutputDto> {
    const [branch, permission] = await Promise.all([
      this.branchGateway.findById(branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Deposit.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!branch) {
      throw new ResourceNotFoundError("Not found a branch with submitted id");
    }

    const newDeposit = Deposit.create(undefined, name, branch);

    await this.depositGateway.save(newDeposit);

    const output = this.presentOutput(newDeposit);

    return output;
  }

  private presentOutput(deposit: Deposit): CreateDepositOutputDto {
    const output: CreateDepositOutputDto = {
      id: deposit.id,
      name: deposit.name,
    };

    return output;
  }
}
