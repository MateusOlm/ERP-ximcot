import { DepositGateway } from "@/domain/entities/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/deposit/deposit";

export type CreateDepositInputDto = {
  name: string;
};

export type CreateDepositOutputDto = {
  id: string;
  name: string;
};

export class CreateDepositUsecase implements Usecase<
  CreateDepositInputDto,
  CreateDepositOutputDto
> {
  private constructor(private depositGateway: DepositGateway) {}

  public static create(depositGateway: DepositGateway) {
    return new CreateDepositUsecase(depositGateway);
  }

  async execute({
    name,
  }: CreateDepositInputDto): Promise<CreateDepositOutputDto> {
    const newDeposit = Deposit.create(undefined, name);

    await this.depositGateway.save(newDeposit);

    const output = this.presentOutput(newDeposit);

    return output;
  }

  private presentOutput(deposit: Deposit): CreateDepositOutputDto {
    const output: CreateDepositOutputDto = {
      id: deposit.id,
      name: deposit.name,
    };

    return output;
  }
}
