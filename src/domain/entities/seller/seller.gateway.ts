import { Seller } from "./seller";

export interface SellerGateway {
  save(client: Seller): Promise<Seller>;
  update(client: Seller): Promise<Seller>;
  list(): Promise<Seller[]>;
  findByDocument(document: string): Promise<Seller>;
  findById(id: string): Promise<Seller>;
}
