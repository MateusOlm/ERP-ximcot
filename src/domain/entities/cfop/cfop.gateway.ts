import { Cfop } from "./cfop";

export interface CfopGateway {
  save(cfop: Cfop): Promise<Cfop>;
  update(cfop: Cfop): Promise<Cfop>;
  list(): Promise<Cfop[]>;
  findById(id: string): Promise<Cfop>;
}