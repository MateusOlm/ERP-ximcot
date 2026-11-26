import { CashierTransaction } from "@/domain/entities/cashier-module/cashier-transaction/cashier-transaction";

export interface CashierTransactionGateway {
  save(cashierTransaction: CashierTransaction, cashierSessionForeignId?: string): Promise<CashierTransaction>;
  update(cashierTransaction: CashierTransaction): Promise<CashierTransaction>;
  list(): Promise<CashierTransaction[]>;
  findById(id: string): Promise<CashierTransaction>;
}
