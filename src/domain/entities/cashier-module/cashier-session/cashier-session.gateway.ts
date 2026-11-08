import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";

export interface CashierSessionGateway {
  save(cashierSession: CashierSession): Promise<CashierSession>;
  update(cashierSession: CashierSession): Promise<CashierSession>;
  list(branchForeignId: string): Promise<CashierSession[]>;
  findById(id: string, branchForeignId: string, userForeignId: string): Promise<CashierSession>;
  findLastCashierByUsername(userForeignId: string, branchForeignId: string): Promise<CashierSession>;
}