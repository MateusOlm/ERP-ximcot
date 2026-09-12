import { TransactionMethod } from "./transaction-method";

export interface TransactionMethodGateway {
  save(transactionMethod: TransactionMethod): Promise<TransactionMethod>;
  update(transactionMethod: TransactionMethod): Promise<TransactionMethod>;
  list(): Promise<TransactionMethod[]>;
  findById(id: string): Promise<TransactionMethod>;
}