import { Payment } from "@/domain/entities/payment/payment";
import { PaymentGateway } from "@/domain/entities/payment/payment.gateway";

export class InMemoryPaymentDb implements PaymentGateway {
  private constructor(public readonly items: Payment[]) {}

  public static create(items: Payment[] = []) {
    return new InMemoryPaymentDb([...items]);
  }

  async save(entity: Payment): Promise<Payment> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: Payment): Promise<Payment> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<Payment[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<Payment> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
