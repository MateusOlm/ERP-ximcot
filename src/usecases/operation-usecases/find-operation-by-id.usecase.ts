import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindOperationByIdInputDto = {
  id: string;
};

export type FindOperationByIdOutputDto = {
  id: string;
  name: string;
  isInput: boolean;
};

export class FindOperationByIdUsecase implements Usecase<
  FindOperationByIdInputDto,
  FindOperationByIdOutputDto
> {
  private constructor(private operationGateway: OperationGateway) {}

  public static create(operationGateway: OperationGateway) {
    return new FindOperationByIdUsecase(operationGateway);
  }

  async execute({ id }: FindOperationByIdInputDto): Promise<FindOperationByIdOutputDto> {
    let operation: Operation;

    operation = await this.operationGateway.findById(id);

    if (!operation) {
      throw new ResourceNotFoundError("Not found an operation with submitted id");
    }

    const output = this.presentOutput(operation);

    return output;
  }

  private presentOutput(operation: Operation): FindOperationByIdOutputDto {
    const output: FindOperationByIdOutputDto = {
      id: operation.id,
      name: operation.name,
      isInput: operation.isInput
    };

    return output;
  }
}
