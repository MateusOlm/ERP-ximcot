import { BanckAccount } from "./bank-account";

export interface BankAccountGateway {
    save(bankAccount: BanckAccount): Promise<BanckAccount>;
    update(bankAccount: BanckAccount): Promise<BanckAccount>;
    list(): Promise<BanckAccount[]>;
    findById(id: string): Promise<BanckAccount>;
}
