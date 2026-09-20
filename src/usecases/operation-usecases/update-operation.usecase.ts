import { OperationGateway } from "@/domain/entities/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/operation/operation";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateOperationInputDto = {
  id: string;
  name: string;
};

export type UpdateOperationOutputDto = {
  id: string;
  name: string;
};

export class UpdateOperationUsecase implements Usecase<
  UpdateOperationInputDto,
  UpdateOperationOutputDto
> {
  private constructor(private operationGateway: OperationGateway) {}

  public static create(operationGateway: OperationGateway) {
    return new UpdateOperationUsecase(operationGateway);
  }

  async execute({
    id,
    name,
  }: UpdateOperationInputDto): Promise<UpdateOperationOutputDto> {
    const existOperation = await this.operationGateway.findById(id);

    if (!existOperation) {
      throw new ResourceNotFoundError("Not found an operation with submitted id");
    }
    
    const newOperation = Operation.create(id, name);

    await this.operationGateway.save(newOperation);

    const output = this.presentOutput(newOperation);

    return output;
  }

  private presentOutput(operation: Operation): UpdateOperationOutputDto {
    const output: UpdateOperationOutputDto = {
      id: operation.id,
      name: operation.name,
    };

    return output;
  }
}
