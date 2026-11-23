import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BankAccount } from "@/domain/entities/cashier-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/cashier-module/bank-account/bank-account.gateway";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateBankAccountInputDto = {
  id: string;
  bank: string;
  branchForeignId: string;
};

export type UpdateBankAccountOutputDto = {
  id: string;
  bank: string;
};

export class UpdateBankAccountUsecase
  implements Usecase<UpdateBankAccountInputDto, UpdateBankAccountOutputDto>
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
    const usecase = new UpdateBankAccountUsecase(
      bankAccountGateway,
      branchGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id, bank, branchForeignId }: UpdateBankAccountInputDto,
    authenticatedUsername?: string,
  ): Promise<UpdateBankAccountOutputDto> {
    const [existBankAccount, branch, permission] = await Promise.all([
      this.bankAccountGateway.findById(id, branchForeignId),
      this.branchGateway.findById(branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        BankAccount.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existBankAccount || !branch) {
      throw new ResourceNotFoundError(
        "Not found a bank account or a branch with the submitted id",
      );
    }

    const updatedBankAccount = BankAccount.create(id, bank, branch);

    await this.bankAccountGateway.update(updatedBankAccount);

    const output = this.presentOutput(updatedBankAccount);

    return output;
  }

  private presentOutput(bankAccount: BankAccount): UpdateBankAccountOutputDto {
    const output: UpdateBankAccountOutputDto = {
      id: bankAccount.id,
      bank: bankAccount.bank,
    };

    return output;
  }
}
