import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";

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

  async list(branchForeignId: string): Promise<Payment[]> {
    return this.items.filter((item) => item.branch.id === branchForeignId);
  }

  async findById(id: string): Promise<Payment> {
    return this.items.find((item) => item.id === id)!;
  }
}
