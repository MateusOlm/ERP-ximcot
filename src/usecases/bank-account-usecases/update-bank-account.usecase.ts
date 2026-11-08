import { BankAccount } from "@/domain/entities/company-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/company-module/bank-account/bank-account.gateway";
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

export class UpdateBankAccountUsecase implements Usecase<
  UpdateBankAccountInputDto,
  UpdateBankAccountOutputDto
> {
  private constructor(
    private readonly bankAccountGateway: BankAccountGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    bankAccountGateway: BankAccountGateway,
    branchGateway: BranchGateway,
  ) {
    return new UpdateBankAccountUsecase(bankAccountGateway, branchGateway);
  }

  public async execute({
    id,
    bank,
    branchForeignId,
  }: UpdateBankAccountInputDto): Promise<UpdateBankAccountOutputDto> {
    const [existBankAccount, branch] = await Promise.all([this.bankAccountGateway.findById(id, branchForeignId), this.branchGateway.findById(branchForeignId)]);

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
