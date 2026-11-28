import { ListQuery } from "@/domain/list-query";
import { CashierSession } from "@/domain/entities/cashier-module/cashier-session/cashier-session";

export type CashierSessionListFilters = ListQuery & {
  isOpen?: boolean;
  dateFrom?: string;
  dateTo?: string;
};

export interface CashierSessionGateway {
  save(cashierSession: CashierSession): Promise<CashierSession>;
  update(cashierSession: CashierSession): Promise<CashierSession>;
  list(branchForeignId: string, filters?: CashierSessionListFilters): Promise<CashierSession[]>;
  findById(id: string, branchForeignId: string, userForeignId?: string): Promise<CashierSession>;
  findLastCashierByUsername(username: string, branchForeignId: string): Promise<CashierSession>;
}
