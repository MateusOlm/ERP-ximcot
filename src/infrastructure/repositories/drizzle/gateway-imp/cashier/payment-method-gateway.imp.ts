import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";
import { PaymentMethodGateway } from "@/domain/entities/cashier-module/payment-method/payment-method.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { paymentMethodsTable } from "../../schema/payment-method.schema";

type QueryProps = typeof paymentMethodsTable.$inferSelect;

export class PaymentMethodRepositoryDrizzle implements PaymentMethodGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new PaymentMethodRepositoryDrizzle(drizzle); }
  async save(entity: PaymentMethod): Promise<PaymentMethod> {
    await this.drizzle.insert(paymentMethodsTable).values({ id: entity.id, method: entity.method });
    return entity;
  }
  async update(entity: PaymentMethod): Promise<PaymentMethod> {
    await this.drizzle.update(paymentMethodsTable).set({ method: entity.method }).where(eq(paymentMethodsTable.id, entity.id));
    return entity;
  }
  async list(): Promise<PaymentMethod[]> {
    const query = await this.drizzle.query.paymentMethodsTable.findMany({});
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<PaymentMethod> {
    const query = await this.drizzle.query.paymentMethodsTable.findFirst({ where: { id } });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): PaymentMethod {
    if (!query) return query as never;
    return PaymentMethod.create(query.id, query.method);
  }
}
