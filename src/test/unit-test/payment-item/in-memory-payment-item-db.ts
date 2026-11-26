import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";

export class InMemoryPaymentItemDb implements PaymentItemGateway {
  private constructor(public readonly items: PaymentItem[]) {}

  public static create(items: PaymentItem[] = []) {
    return new InMemoryPaymentItemDb([...items]);
  }

  async save(entity: PaymentItem): Promise<PaymentItem> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: PaymentItem): Promise<PaymentItem> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<PaymentItem[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<PaymentItem> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }

  async deletePayment(id: string): Promise<boolean> {
    const index = this.items.findIndex((item) => item.id === id);
    if (index < 0) return false;
    this.items.splice(index, 1);
    return true;
  }
}
