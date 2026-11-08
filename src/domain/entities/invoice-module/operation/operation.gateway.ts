import { Operation } from "@/domain/entities/invoice-module/operation/operation";

export interface OperationGateway {
  save(operation: Operation): Promise<Operation>;
  update(operation: Operation): Promise<Operation>;
  list(): Promise<Operation[]>;
  findById(id: string): Promise<Operation>;
}