import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BankAccount } from "@/domain/entities/company-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/company-module/bank-account/bank-account.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListBankAccountInputDTO = {
  branchForeignId: string;
};

export type ListBankAccountOutputDTO = {
  bankAccounts: {
    id: string;
    bank: string;
  }[];
};

export class ListBankAccountUsecase
  implements Usecase<ListBankAccountInputDTO, ListBankAccountOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly bankAccountGateway: BankAccountGateway,
  ) {}

  public static create(
    bankAccountGateway: BankAccountGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new ListBankAccountUsecase(bankAccountGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    { branchForeignId }: ListBankAccountInputDTO,
    authenticatedUsername?: string,
  ): Promise<ListBankAccountOutputDTO> {
    let bankAccounts: BankAccount[];

    let permission: boolean;
    [bankAccounts, permission] = await Promise.all([
      this.bankAccountGateway.list(branchForeignId),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        BankAccount.moduleName,
        "GET",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    const output = this.presentOutput(bankAccounts);

    return output;
  }

  private presentOutput(bankAccounts: BankAccount[]): ListBankAccountOutputDTO {
    return {
      bankAccounts: bankAccounts.map((bankAccount) => {
        return {
          id: bankAccount.id,
          bank: bankAccount.bank,
        };
      }),
    };
  }
}
