import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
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

export class FindBankAccountByIdUsecase
  implements Usecase<FindBankAccountByIdInputDTO, FindBankAccountByIdOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly bankAccountGateway: BankAccountGateway,
  ) {}

  public static create(
    bankAccountGateway: BankAccountGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new FindBankAccountByIdUsecase(bankAccountGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { id, branchForeignId }: FindBankAccountByIdInputDTO,
    authenticatedUsername?: string,
  ): Promise<FindBankAccountByIdOutputDTO> {
    let bankAccount: BankAccount;

    let permission: boolean;
    [bankAccount, permission] = await Promise.all([
      this.bankAccountGateway.findById(id, branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        BankAccount.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!bankAccount) {
      throw new ResourceNotFoundError(
        "Not found a bank account with the submitted id",
      );
    }

    const output = this.presentOutput(bankAccount);

    return output;
  }

  private presentOutput(
    bankAccount: BankAccount,
  ): FindBankAccountByIdOutputDTO {
    const output: FindBankAccountByIdOutputDTO = {
      id: bankAccount.id,
      bank: bankAccount.bank,
    };

    return output;
  }
}
