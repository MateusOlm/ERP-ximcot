import { DepositItem } from "./deposit-item";

export interface DepositItemGateway {
  save(depositItem: DepositItem): Promise<DepositItem>;
  update(depositItem: DepositItem): Promise<DepositItem>;
  list(depositForeignId: string): Promise<DepositItem[]>;
  findById(depositForeignId: string, productForeignId: string): Promise<DepositItem>;
}
