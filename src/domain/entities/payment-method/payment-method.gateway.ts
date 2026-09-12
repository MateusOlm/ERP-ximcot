import { PaymentMethod } from "./payment-method";

export interface PaymentMethodGateway {
  save(client: PaymentMethod): Promise<PaymentMethod>;
  update(client: PaymentMethod): Promise<PaymentMethod>;
  list(): Promise<PaymentMethod[]>;
  findById(id: string): Promise<PaymentMethod>;
}
