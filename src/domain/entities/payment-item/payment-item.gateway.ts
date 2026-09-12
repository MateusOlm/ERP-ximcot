import PaymentItem from "./payment-item";

export interface PaymentItemGateway {
  save(client: PaymentItem): Promise<PaymentItem>;
  update(client: PaymentItem): Promise<PaymentItem>;
  list(): Promise<PaymentItem[]>;
  findById(id: string): Promise<PaymentItem>;
}
