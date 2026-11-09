import { Payment } from "@/domain/entities/cashier-module/payment/payment";
import { PaymentGateway } from "@/domain/entities/cashier-module/payment/payment.gateway";
import { eq } from "drizzle-orm";
import { DrizzleDB } from "../../drizzle";
import { paymentsTable } from "../../schema/payment.schema";
import { mapPayment, PaymentQueryProps } from "./cashier-mapper";

type QueryProps = PaymentQueryProps;

const paymentWith = {
  paymentItems: { with: { paymentMethod: true } },
  bankAccount: { with: { branch: { with: { company: true } } } },
  branch: { with: { company: true } },
} as const;

export class PaymentRepositoryDrizzle implements PaymentGateway {
  private constructor(private readonly drizzle: DrizzleDB) {}
  public static create(drizzle: DrizzleDB) { return new PaymentRepositoryDrizzle(drizzle); }
  async save(entity: Payment): Promise<Payment> {
    await this.drizzle.insert(paymentsTable).values({
      id: entity.id,
      instant: entity.instant,
      totalValue: entity.totalValue,
      cashierSessionForeignId: entity.cashierSessionForeignId,
      invoiceForeignId: entity.invoiceForeignId,
      bankAccountForeignId: entity.bankAccount.id,
      branchForeignId: entity.branch.id,
    });
    return entity;
  }
  async update(entity: Payment): Promise<Payment> {
    await this.drizzle.update(paymentsTable).set({
      instant: entity.instant,
      totalValue: entity.totalValue,
      cashierSessionForeignId: entity.cashierSessionForeignId,
      invoiceForeignId: entity.invoiceForeignId,
      bankAccountForeignId: entity.bankAccount.id,
      branchForeignId: entity.branch.id,
    }).where(eq(paymentsTable.id, entity.id));
    return entity;
  }
  async list(branchForeignId: string): Promise<Payment[]> {
    const query = await this.drizzle.query.paymentsTable.findMany({ where: { branchForeignId }, with: paymentWith });
    return query.map((item) => this.presentOutput(item));
  }
  async findById(id: string): Promise<Payment> {
    const query = await this.drizzle.query.paymentsTable.findFirst({ where: { id }, with: paymentWith });
    return this.presentOutput(query);
  }
  private presentOutput(query: QueryProps | undefined): Payment {
    if (!query) return query as never;
    return mapPayment(query);
  }
}
