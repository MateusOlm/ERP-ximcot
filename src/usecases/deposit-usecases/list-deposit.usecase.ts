import { DepositGateway } from "@/domain/entities/invoice-module/deposit/deposit.gateway";
import { Usecase } from "../usecases";
import { Deposit } from "@/domain/entities/invoice-module/deposit/deposit";

export type ListDepositInputDto = {
  branchForeignId: string;
};

export type ListDepositOutputDto = {
  deposits: {
    id: string;
    name: string;
  }[];
};

export class ListDepositUsecase implements Usecase<
  ListDepositInputDto,
  ListDepositOutputDto
> {
  private constructor(private depositGateway: DepositGateway) {}

  public static create(depositGateway: DepositGateway) {
    return new ListDepositUsecase(depositGateway);
  }

  async execute({
    branchForeignId,
  }: ListDepositInputDto): Promise<ListDepositOutputDto> {
    let deposits: Deposit[];

    deposits = await this.depositGateway.list(branchForeignId);

    const output = this.presentOutput(deposits);

    return output;
  }

  private presentOutput(deposits: Deposit[]): ListDepositOutputDto {
    return {
      deposits: deposits.map((deposit) => {
        return {
          id: deposit.id,
          name: deposit.name,
        };
      }),
    };
  }
}
