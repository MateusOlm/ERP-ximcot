import { Deposit } from "./deposit";

export interface DepositGateway {
  save(deposit: Deposit): Promise<Deposit>;
  update(deposit: Deposit): Promise<Deposit>;
  list(): Promise<Deposit[]>;
  findById(id: string): Promise<Deposit>;
}