import PaymentItem from "@/domain/entities/cashier-module/payment-item/payment-item";

export interface PaymentItemGateway {
  save(paymentItem: PaymentItem): Promise<PaymentItem>;
  update(paymentItem: PaymentItem): Promise<PaymentItem>;
  list(): Promise<PaymentItem[]>;
  findById(id: string): Promise<PaymentItem>;
  deletePayment(id: string): Promise<boolean>;
}
