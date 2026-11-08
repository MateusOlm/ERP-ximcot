import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";

export class InMemoryPaymentMethodDb implements PaymentMethodGateway {
  private constructor(public readonly items: PaymentMethod[]) {}

  public static create(items: PaymentMethod[] = []) {
    return new InMemoryPaymentMethodDb([...items]);
  }

  async save(entity: PaymentMethod): Promise<PaymentMethod> {
    this.items.push(entity);
    return entity;
  }

  async update(entity: PaymentMethod): Promise<PaymentMethod> {
    const keys = ["id"];
    const index = this.items.findIndex((item) =>
      keys.every((key) => (item as any)[key] === (entity as any)[key]),
    );
    if (index >= 0) this.items[index] = entity;
    return entity;
  }

  async list(filter?: string): Promise<PaymentMethod[]> {
    return [...this.items];
  }

  async findById(...values: string[]): Promise<PaymentMethod> {
    const keys = ["id"];
    return this.items.find((item) =>
      values.every((value, index) => (item as any)[keys[index]] === value),
    )!;
  }
}
