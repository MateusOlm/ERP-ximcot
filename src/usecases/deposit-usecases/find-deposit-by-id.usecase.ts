import { DepositGateway } from "@/domain/entities/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/deposit/deposit";

export type FindDepositByIdInputDto = {
  id: string;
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
  }: FindDepositByIdInputDto): Promise<FindDepositByIdOutputDto> {
    let deposit: Deposit;

    deposit = await this.depositGateway.findById(id);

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
