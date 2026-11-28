import { ListQuery } from "@/domain/list-query";
import { Payment } from "@/domain/entities/cashier-module/payment/payment";

export type PaymentListFilters = ListQuery & {
  invoiceForeignId?: string;
  bankAccountForeignId?: string;
  cashierSessionForeignId?: string;
  isPaid?: string;
  dateFrom?: string;
  dateTo?: string;
};

export interface PaymentGateway {
  save(payment: Payment): Promise<Payment>;
  update(payment: Payment): Promise<Payment>;
  list(branchForeignId: string, filters?: PaymentListFilters): Promise<Payment[]>;
  findById(id: string): Promise<Payment>;
}