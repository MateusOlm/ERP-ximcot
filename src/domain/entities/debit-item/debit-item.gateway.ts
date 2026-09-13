import { DebitItem } from "./debit-item";

export interface DebitItemGateway {
  save(debitItem: DebitItem): Promise<DebitItem>;
  update(debitItem: DebitItem): Promise<DebitItem>;
  list(): Promise<DebitItem[]>;
  findById(id: string): Promise<DebitItem>;
}