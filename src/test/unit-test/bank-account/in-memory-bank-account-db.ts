import { BankAccount } from "@/domain/entities/cashier-module/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/cashier-module/bank-account/bank-account.gateway";

export class InMemoryBankAccountDb implements BankAccountGateway {
  private constructor(public readonly items: BankAccount[]) {}

  public static create(items: BankAccount[] = []) {
    return new InMemoryBankAccountDb([...items]);
  }

  async save(entity: BankAccount): Promise<BankAccount> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: BankAccount): Promise<BankAccount> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(branchForeignId: string): Promise<BankAccount[]> {
    return this.items.filter((item) => item.branch.id === branchForeignId);
  }

  async findById(id: string, branchForeignId: string): Promise<BankAccount> {
    return this.items.find(
      (item) => item.id === id && item.branch.id === branchForeignId,
    )!;
  }
}
