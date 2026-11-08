import { TransactionMethod } from "@/domain/entities/cashier-module/transaction-method/transaction-method";

export interface TransactionMethodGateway {
  save(transactionMethod: TransactionMethod): Promise<TransactionMethod>;
  update(transactionMethod: TransactionMethod): Promise<TransactionMethod>;
  list(): Promise<TransactionMethod[]>;
  findById(id: string): Promise<TransactionMethod>;
}