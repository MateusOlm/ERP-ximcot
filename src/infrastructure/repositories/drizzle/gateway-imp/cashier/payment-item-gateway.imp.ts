import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";
import { PaymentItemGateway } from "@/domain/entities/cashier-module/payment-item/payment-item.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { paymentItemsTable } from "../../schema/payment-item.schema";
import { mapPaymentItem, PaymentItemQueryProps } from "./cashier-mapper";

type QueryProps = PaymentItemQueryProps;

export class PaymentItemRepositoryDrizzle implements PaymentItemGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new PaymentItemRepositoryDrizzle(drizzle); }
  async save(entity: PaymentItem): Promise<PaymentItem> {
    await this.drizzle.insert(paymentItemsTable).values({
      id: entity.id,
      paymentForeignId: entity.paymentForeignId,
      paymentDate: entity.paymentDate,
      installmentPrice: entity.installmentPrice,
      isPaid: entity.isPaid,
      paymentMethodForeignId: entity.paymentMethod.id,
    });
    return entity;
  }
  async update(entity: PaymentItem): Promise<PaymentItem> {
    await this.drizzle.update(paymentItemsTable).set({
      paymentForeignId: entity.paymentForeignId,
      paymentDate: entity.paymentDate,
      installmentPrice: entity.installmentPrice,
      isPaid: entity.isPaid,
      paymentMethodForeignId: entity.paymentMethod.id,
    }).where(eq(paymentItemsTable.id, entity.id));
    return entity;
  }
  async list(): Promise<PaymentItem[]> {
    const query = await this.drizzle.query.paymentItemsTable.findMany({ with: { paymentMethod: true } });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<PaymentItem> {
    const query = await this.drizzle.query.paymentItemsTable.findFirst({ where: { id }, with: { paymentMethod: true } });
    return this.presentOutput(query);
  }
  async deletePayment(id: string): Promise<boolean> {
    const deleted = await this.drizzle.delete(paymentItemsTable)
      .where(eq(paymentItemsTable.id, id))
      .returning({ id: paymentItemsTable.id });
    return deleted.length > 0;
  }
  private presentOutput(query: QueryProps | undefined): PaymentItem {
    if (!query) return query as never;
    return mapPaymentItem(query);
  }
}
