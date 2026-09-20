import { Debit } from "./debit";

export interface DebitGateway {
  save(debit: Debit): Promise<Debit>;
  update(debit: Debit): Promise<Debit>;
  list(): Promise<Debit[]>;
  findById(id: string): Promise<Debit>;
  findByInvoiceForeignId(invoiceForeignId: string): Promise<Debit>;
}