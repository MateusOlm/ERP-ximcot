import { BankAccount } from "@/domain/entities/company-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/company-module/bank-account/bank-account.gateway";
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

export class CreateBankAccountUsecase implements Usecase<
  CreateBankAccountInputDto,
  CreateBankAccountOutputDto
> {
  private constructor(
    private readonly bankAccountGateway: BankAccountGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    bankAccountGateway: BankAccountGateway,
    branchGateway: BranchGateway,
  ) {
    return new CreateBankAccountUsecase(bankAccountGateway, branchGateway);
  }

  public async execute({
    bank,
    branchForeignId,
  }: CreateBankAccountInputDto): Promise<CreateBankAccountOutputDto> {
    const branch: Branch = await this.branchGateway.findById(branchForeignId);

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
