import { InvoiceItem } from "@/domain/entities/invoice-item/invoice-item";
import { InvoiceItemGateway } from "@/domain/entities/invoice-item/invoice-item.gateway";

export class InMemoryInvoiceItemDb implements InvoiceItemGateway {
  private constructor(public readonly items: InvoiceItem[]) {}

  public static create(items: InvoiceItem[] = []) {
    return new InMemoryInvoiceItemDb([...items]);
  }

  async save(entity: InvoiceItem): Promise<InvoiceItem> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: InvoiceItem): Promise<InvoiceItem> {
    const keys = ["invoiceForeignId","productForeignId"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<InvoiceItem[]> {
    return filter === undefined
      ? [...this.items]
      : this.items.filter((item) => (item as any)["invoiceForeignId"] === filter);
  }

  async findById(...values: string[]): Promise<InvoiceItem> {
    const keys = ["invoiceForeignId","productForeignId"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
