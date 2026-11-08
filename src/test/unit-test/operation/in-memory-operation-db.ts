import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";

export class InMemoryOperationDb implements OperationGateway {
  private constructor(public readonly items: Operation[]) {}

  public static create(items: Operation[] = []) {
    return new InMemoryOperationDb([...items]);
  }

  async save(operation: Operation): Promise<Operation> {
    this.items.push(operation);
    return operation;
  }

  async update(operation: Operation): Promise<Operation> {
    const index = this.items.findIndex(({ id }) => id === operation.id);

    if (index >= 0) {
      this.items[index] = operation;
    }

    return operation;
  }

  async list(): Promise<Operation[]> {
    return [...this.items];
  }

  async findById(id: string): Promise<Operation> {
    return this.items.find((operation) => operation.id === id)!;
  }
}
