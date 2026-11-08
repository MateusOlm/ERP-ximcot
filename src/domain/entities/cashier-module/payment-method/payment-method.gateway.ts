import { PaymentMethod } from "@/domain/entities/cashier-module/payment-method/payment-method";

export interface PaymentMethodGateway {
  save(paymentMethod: PaymentMethod): Promise<PaymentMethod>;
  update(paymentMethod: PaymentMethod): Promise<PaymentMethod>;
  list(): Promise<PaymentMethod[]>;
  findById(id: string): Promise<PaymentMethod>;
}
