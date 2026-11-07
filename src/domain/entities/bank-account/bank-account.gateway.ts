import { BankAccount } from "./bank-account";

export interface BankAccountGateway {
    save(bankAccount: BankAccount): Promise<BankAccount>;
    update(bankAccount: BankAccount): Promise<BankAccount>;
    list(branchForeignId: string): Promise<BankAccount[]>;
    findById(id: string, branchForeignId: string): Promise<BankAccount>;
}
