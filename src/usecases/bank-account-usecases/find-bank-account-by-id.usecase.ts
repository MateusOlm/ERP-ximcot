import { BankAccount } from "@/domain/entities/company-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/company-module/bank-account/bank-account.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindBankAccountByIdInputDTO = {
  id: string;
  branchForeignId: string;
};

export type FindBankAccountByIdOutputDTO = {
  id: string;
  bank: string;
};

export class FindBankAccountByIdUsecase implements Usecase<
  FindBankAccountByIdInputDTO,
  FindBankAccountByIdOutputDTO
> {
  private constructor(private readonly bankAccountGateway: BankAccountGateway) {}

  public static create(bankAccountGateway: BankAccountGateway) {
    return new FindBankAccountByIdUsecase(bankAccountGateway);
  }

  public async execute({
    id,
    branchForeignId
  }: FindBankAccountByIdInputDTO): Promise<FindBankAccountByIdOutputDTO> {
    let bankAccount: BankAccount;

    bankAccount = await this.bankAccountGateway.findById(id, branchForeignId);

    if (!bankAccount) {
      throw new ResourceNotFoundError("Not found a bank account with the submitted id");
    }

    const output = this.presentOutput(bankAccount);

    return output;
  }

  private presentOutput(bankAccount: BankAccount): FindBankAccountByIdOutputDTO {
    const output: FindBankAccountByIdOutputDTO = {
      id: bankAccount.id,
      bank: bankAccount.bank,
    };

    return output;
  }
}