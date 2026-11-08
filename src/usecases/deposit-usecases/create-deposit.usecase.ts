import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";
import { BranchGateway } from "@/domain/entities/company-module/branch/branch.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type CreateDepositInputDto = {
  name: string;
  branchForeignId: string;
};

export type CreateDepositOutputDto = {
  id: string;
  name: string;
};

export class CreateDepositUsecase implements Usecase<
  CreateDepositInputDto,
  CreateDepositOutputDto
> {
  private constructor(
    private readonly depositGateway: DepositGateway,
    private readonly branchGateway: BranchGateway,
  ) {}

  public static create(
    depositGateway: DepositGateway,
    branchGateway: BranchGateway,
  ) {
    return new CreateDepositUsecase(depositGateway, branchGateway);
  }

  async execute({
    name,
    branchForeignId,
  }: CreateDepositInputDto): Promise<CreateDepositOutputDto> {
    const branch = await this.branchGateway.findById(branchForeignId);

    if (!branch) {
      throw new ResourceNotFoundError("Not found a branch with submitted id");
    }

    const newDeposit = Deposit.create(undefined, name, branch);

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
