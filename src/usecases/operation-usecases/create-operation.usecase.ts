import { OperationGateway } from "@/domain/entities/operation/operation.gateway";
import { Usecase } from "../usecases";
import { Operation } from "@/domain/entities/operation/operation";

export type CreateOperationInputDto = {
  name: string;
};

export type CreateOperationOutputDto = {
  id: string;
  name: string;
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
  }: CreateOperationInputDto): Promise<CreateOperationOutputDto> {
    const newOperation = Operation.create(undefined, name);

    await this.operationGateway.save(newOperation);

    const output = this.presentOutput(newOperation);

    return output;
  }

  private presentOutput(Operation: Operation): CreateOperationOutputDto {
    const output: CreateOperationOutputDto = {
      id: Operation.id,
      name: Operation.name,
    };

    return output;
  }
}
