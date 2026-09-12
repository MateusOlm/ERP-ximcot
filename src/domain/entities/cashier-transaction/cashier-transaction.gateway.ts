import { CashierTransaction } from "./cashier-transaction";

export interface CashierTransactionGateway {
  save(cashierTransaction: CashierTransaction): Promise<CashierTransaction>;
  update(cashierTransaction: CashierTransaction): Promise<CashierTransaction>;
  list(): Promise<CashierTransaction[]>;
  findById(id: string): Promise<CashierTransaction>;
}