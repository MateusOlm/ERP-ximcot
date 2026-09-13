import { BankAccount } from "@/domain/entities/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/bank-account/bank-account.gateway";
import { Usecase } from "@/usecases/usecases";

export type UpdateBankAccountInputDto = {
  id: string;
  bank: string;
};

export type UpdateBankAccountOutputDto = {
  id: string;
  bank: string;
};

export class UpdateBankAccountUsecase implements Usecase<
  UpdateBankAccountInputDto,
  UpdateBankAccountOutputDto
> {
  private constructor(private readonly bankAccountGateway: BankAccountGateway) {}

  public static create(bankAccountGateway: BankAccountGateway) {
    return new UpdateBankAccountUsecase(bankAccountGateway);
  }

  public async execute({
    id,
    bank
  }: UpdateBankAccountInputDto): Promise<UpdateBankAccountOutputDto> {
    const updatedBankAccount = BankAccount.create(
      id,
      bank
    );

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
