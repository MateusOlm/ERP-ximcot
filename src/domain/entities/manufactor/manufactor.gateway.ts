import { Manufactor } from "./manufactor";

export interface ManufactorGateway {
  save(manufactor: Manufactor): Promise<Manufactor>;
  update(manufactor: Manufactor): Promise<Manufactor>;
  list(): Promise<Manufactor[]>;
  findByDocument(document: string): Promise<Manufactor>;
  findById(id: string): Promise<Manufactor>;
}
