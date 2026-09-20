import { CashierSession } from "./cashier-session";

export interface CashierSessionGateway {
  save(cashierSession: CashierSession): Promise<CashierSession>;
  update(cashierSession: CashierSession): Promise<CashierSession>;
  list(): Promise<CashierSession[]>;
  findById(id: string): Promise<CashierSession>;
  findByUserForeignId(userForeignId: string): Promise<CashierSession>;
}