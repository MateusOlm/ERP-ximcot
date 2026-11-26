import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";

export class InMemoryInvoiceDb implements InvoiceGateway {
  private constructor(public readonly items: Invoice[]) {}

  public static create(items: Invoice[] = []) {
    return new InMemoryInvoiceDb([...items]);
  }

  async save(entity: Invoice): Promise<Invoice> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Invoice): Promise<Invoice> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(branchForeignId: string): Promise<Invoice[]> {
    return this.items.filter((item) => item.branch.id === branchForeignId);
  }

  async listInvoiceByProduct(productForeignId: string, branchForeignId: string): Promise<Invoice[]> {
    return this.items.filter((item) => item.branch.id === branchForeignId && item.invoiceItems.some((line) => line.product.id === productForeignId));
  }

  async findById(...values: string[]): Promise<Invoice> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }

  async findLastOrderNumberByBranch(branchForeignId: string): Promise<number> {
    return this.items
      .filter((item) => item.branch.id === branchForeignId)
      .reduce((last, item) => Math.max(last, item.invoiceNumber), 0);
  }
}
