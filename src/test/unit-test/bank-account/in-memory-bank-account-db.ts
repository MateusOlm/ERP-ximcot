import { BankAccount } from "@/domain/entities/bank-account/bank-account";
import { BankAccountGateway } from "@/domain/entities/bank-account/bank-account.gateway";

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

  async list(filter?: string): Promise<BankAccount[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<BankAccount> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
