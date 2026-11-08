import { OperationGateway } from "@/domain/entities/invoice-module/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/invoice-module/operation/operation";

export type CreateOperationInputDto = {
  name: string;
  isInput: boolean;
};

export type CreateOperationOutputDto = {
  id: string;
  name: string;
  isInput: boolean;
};

export class CreateOperationUsecase implements Usecase<
  CreateOperationInputDto,
  CreateOperationOutputDto
> {
  private constructor(private operationGateway: OperationGateway) {}

  public static create(operationGateway: OperationGateway) {
    return new CreateOperationUsecase(operationGateway);
  }

  async execute({
    name,
    isInput
  }: CreateOperationInputDto): Promise<CreateOperationOutputDto> {
    const newOperation = Operation.create(undefined, name, isInput);

    await this.operationGateway.save(newOperation);

    const output = this.presentOutput(newOperation);

    return output;
  }

  private presentOutput(operation: Operation): CreateOperationOutputDto {
    const output: CreateOperationOutputDto = {
      id: operation.id,
      name: operation.name,
      isInput: operation.isInput
    };

    return output;
  }
}
