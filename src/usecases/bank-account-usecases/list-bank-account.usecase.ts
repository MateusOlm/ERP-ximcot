import { BankAccount } from "@/domain/entities/company-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/company-module/bank-account/bank-account.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListBankAccountInputDTO = {
  branchForeignId: string;
};

export type ListBankAccountOutputDTO = {
  bankAccounts: {
    id: string;
    bank: string
  }[];
};

export class ListBankAccountUsecase implements Usecase<
  ListBankAccountInputDTO,
  ListBankAccountOutputDTO
> {
  private constructor(
    private readonly bankAccountGateway: BankAccountGateway,
  ) {}

  public static create(bankAccountGateway: BankAccountGateway) {
    return new ListBankAccountUsecase(bankAccountGateway);
  }

  public async execute({
    branchForeignId
  }: ListBankAccountInputDTO): Promise<ListBankAccountOutputDTO> {
    let bankAccounts: BankAccount[];

    bankAccounts = await this.bankAccountGateway.list(branchForeignId);

    const output = this.presentOutput(bankAccounts);

    return output;
  }

  private presentOutput(bankAccounts: BankAccount[]): ListBankAccountOutputDTO {
    return {
      bankAccounts: bankAccounts.map((bankAccount) => {
        return {
          id: bankAccount.id,
          bank: bankAccount.bank
        };
      }),
    };
  }
}
