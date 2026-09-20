import { DepositGateway } from "@/domain/entities/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/deposit/deposit";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateDepositInputDto = {
  id: string;
  name: string;
};

export type UpdateDepositOutputDto = {
  id: string;
  name: string;
};

export class UpdateDepositUsecase implements Usecase<
  UpdateDepositInputDto,
  UpdateDepositOutputDto
> {
  private constructor(private depositGateway: DepositGateway) {}

  public static create(depositGateway: DepositGateway) {
    return new UpdateDepositUsecase(depositGateway);
  }

  async execute({
    id,
    name,
  }: UpdateDepositInputDto): Promise<UpdateDepositOutputDto> {
    const existDeposit = await this.depositGateway.findById(id);

    if (!existDeposit) {
      throw new ResourceNotFoundError("Not found a deposit with submitted id");
    }
    
    const updatedDeposit = Deposit.create(id, name);

    await this.depositGateway.save(updatedDeposit);

    const output = this.presentOutput(updatedDeposit);

    return output;
  }

  private presentOutput(deposit: Deposit): UpdateDepositOutputDto {
    const output: UpdateDepositOutputDto = {
      id: deposit.id,
      name: deposit.name,
    };

    return output;
  }
}
