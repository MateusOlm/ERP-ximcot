import { Payment } from "./payment";

export interface PaymentGateway {
  save(payment: Payment): Promise<Payment>;
  update(payment: Payment): Promise<Payment>;
  list(branchForeignId: string): Promise<Payment[]>;
  findById(id: string): Promise<Payment>;
}
