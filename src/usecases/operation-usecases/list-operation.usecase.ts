import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";

export type ListOperationInputDto = void;

export type ListOperationOutputDto = {
  operations: {
    id: string;
    name: string;
    isInput: boolean;
  }[];
};

export class ListOperationUsecase implements Usecase<
  ListOperationInputDto,
  ListOperationOutputDto
> {
  private constructor(private operationGateway: OperationGateway) {}

  public static create(operationGateway: OperationGateway) {
    return new ListOperationUsecase(operationGateway);
  }

  async execute(input: ListOperationInputDto): Promise<ListOperationOutputDto> {
    let operations: Operation[];

    operations = await this.operationGateway.list();

    const output = this.presentOutput(operations);

    return output;
  }

  private presentOutput(operations: Operation[]): ListOperationOutputDto {
    return {
      operations: operations.map((operation) => {
        return {
          id: operation.id,
          name: operation.name,
          isInput: operation.isInput
        };
      }),
    };
  }
}
