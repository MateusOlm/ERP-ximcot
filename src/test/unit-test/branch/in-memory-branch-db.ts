import { Branch } from "@/domain/entities/company-module/branch/branch";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";

export class InMemoryBranchDb implements BranchGateway {
  private constructor(public readonly items: Branch[]) {}

  public static create(items: Branch[] = []) {
    return new InMemoryBranchDb([...items]);
  }

  async save(entity: Branch): Promise<Branch> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Branch): Promise<Branch> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Branch[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Branch> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }

  async findByCompanyForeignIdAndBranchOrder(
    companyForeignId: string,
    branchOrder: string,
  ): Promise<Branch> {
    return this.items.find(
      (item) =>
        (item as any).companyForeignId === companyForeignId &&
        item.branchOrder === branchOrder,
    )!;
  }
}
