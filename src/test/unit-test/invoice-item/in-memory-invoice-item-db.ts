import { InvoiceItem } from "@/domain/entities/invoice-module/invoice-item/invoice-item";
import { InvoiceItemGateway } from "@/domain/entities/invoice-module/invoice-item/invoice-item.gateway";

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
    const index = this.items.findIndex((item) => item.id === entity.id);
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<InvoiceItem[]> {
    return filter === undefined
      ? [...this.items]
      : this.items.filter((item) => (item as any)["invoiceForeignId"] === filter);
  }

  async findById(id: string): Promise<InvoiceItem> {
    return this.items.find((item) => item.id === id)!;
  }

  async deleteInvoiceItem(id: string): Promise<boolean> {
    const index = this.items.findIndex((item) => item.id === id);
    if (index < 0) return false;
    this.items.splice(index, 1);
    return true;
  }
}
