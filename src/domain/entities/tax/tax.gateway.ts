import { Tax } from "./tax";

export interface TaxGateway {
  save(tax: Tax): Promise<Tax>;
  update(tax: Tax): Promise<Tax>;
  list(): Promise<Tax[]>;
  listById(id: string): Promise<Tax>;
}