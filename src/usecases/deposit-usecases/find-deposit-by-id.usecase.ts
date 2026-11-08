import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindDepositByIdInputDto = {
  id: string;
  branchForeignId: string;
};

export type FindDepositByIdOutputDto = {
  id: string;
  name: string;
};

export class FindDepositByIdUsecase implements Usecase<
  FindDepositByIdInputDto,
  FindDepositByIdOutputDto
> {
  private constructor(private depositGateway: DepositGateway) {}

  public static create(depositGateway: DepositGateway) {
    return new FindDepositByIdUsecase(depositGateway);
  }

  async execute({
    id,
    branchForeignId
  }: FindDepositByIdInputDto): Promise<FindDepositByIdOutputDto> {
    let deposit: Deposit;

    deposit = await this.depositGateway.findById(id, branchForeignId);

    if (!deposit) {
      throw new ResourceNotFoundError("Not found a deposit with submitted id");
    }

    const output = this.presentOutput(deposit);

    return output;
  }

  private presentOutput(deposit: Deposit): FindDepositByIdOutputDto {
    const output: FindDepositByIdOutputDto = {
      id: deposit.id,
      name: deposit.name,
    };
    return output;
  }
}
