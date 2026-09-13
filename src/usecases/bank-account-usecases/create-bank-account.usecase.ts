import { BankAccount } from "@/domain/entities/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/bank-account/bank-account.gateway";
import { Usecase } from "@/usecases/usecases";

export type CreateBankAccountInputDto = {
  bank: string;
};

export type CreateBankAccountOutputDto = {
  id: string;
  bank: string;
};

export class CreateBankAccountUsecase implements Usecase<
  CreateBankAccountInputDto,
  CreateBankAccountOutputDto
> {
  private constructor(private readonly bankAccountGateway: BankAccountGateway) {}

  public static create(bankAccountGateway: BankAccountGateway) {
    return new CreateBankAccountUsecase(bankAccountGateway);
  }

  public async execute({
    bank
  }: CreateBankAccountInputDto): Promise<CreateBankAccountOutputDto> {
    const newBankAccount = BankAccount.create(
      undefined,
      bank
    );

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
