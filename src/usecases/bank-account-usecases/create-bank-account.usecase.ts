import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BankAccount } from "@/domain/entities/cashier-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/cashier-module/bank-account/bank-account.gateway";
import { Branch } from "@/domain/entities/company-module/branch/branch";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type CreateBankAccountInputDto = {
  bank: string;
  branchForeignId: string;
};

export type CreateBankAccountOutputDto = {
  id: string;
  bank: string;
};

export class CreateBankAccountUsecase
  implements Usecase<CreateBankAccountInputDto, CreateBankAccountOutputDto>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly bankAccountGateway: BankAccountGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    bankAccountGateway: BankAccountGateway,
    branchGateway: BranchGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreateBankAccountUsecase(
      bankAccountGateway,
      branchGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { bank, branchForeignId }: CreateBankAccountInputDto,
    authenticatedUsername?: string,
  ): Promise<CreateBankAccountOutputDto> {
    const [branch, permission] = await Promise.all([
      this.branchGateway.findById(branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        BankAccount.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!branch) {
      throw new ResourceNotFoundError(
        "Not found a branch with the submitted id",
      );
    }

    const newBankAccount = BankAccount.create(undefined, bank, branch);

    await this.bankAccountGateway.save(newBankAccount);

    const output = this.presentOutput(newBankAccount);

    return output;
  }

  private presentOutput(bankAccount: BankAccount): CreateBankAccountOutputDto {
    const output: CreateBankAccountOutputDto = {
      id: bankAccount.id,
      bank: bankAccount.bank,
    };

    return output;
  }
}
