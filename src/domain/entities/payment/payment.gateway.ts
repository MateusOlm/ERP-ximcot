import { Payment } from "./payment";

export interface PaymentGateway {
  save(client: Payment): Promise<Payment>;
  update(client: Payment): Promise<Payment>;
  list(): Promise<Payment[]>;
  findById(id: string): Promise<Payment>;
}
