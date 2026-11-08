import { BankAccount } from "@/domain/entities/company-module/bank-account/bank-account";

export interface BankAccountGateway {
    save(bankAccount: BankAccount): Promise<BankAccount>;
    update(bankAccount: BankAccount): Promise<BankAccount>;
    list(branchForeignId: string): Promise<BankAccount[]>;
    findById(id: string, branchForeignId: string): Promise<BankAccount>;
}
