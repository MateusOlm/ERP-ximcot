import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";

export interface DepositGateway {
  save(deposit: Deposit): Promise<Deposit>;
  update(deposit: Deposit): Promise<Deposit>;
  list(branchForeignId: string): Promise<Deposit[]>;
  findById(id: string, branchForeignId?: string): Promise<Deposit>;
}
