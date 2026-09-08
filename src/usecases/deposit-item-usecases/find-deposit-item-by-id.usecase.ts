import { DepositItemGateway } from "@/domain/entities/deposit-items/deposit-item.gateway";
import { Usecase } from "../usecases";
import { DepositItem } from "@/domain/entities/deposit-items/deposit-item";

export type FindDepositItemByIdInputDto = {
  depositForeignId: string;
  productForeignId: string;
};

export type FindDepositItemByIdOutputDto = {
  depositForeignId: string;
  productForeignId: string;
  quantity: number;
};

export class FindDepositItemByIdUsecase implements Usecase<
  FindDepositItemByIdInputDto,
  FindDepositItemByIdOutputDto
> {
  private constructor(private depositItemGateway: DepositItemGateway) {}

  public static create(depositItemGateway: DepositItemGateway) {
    return new FindDepositItemByIdUsecase(depositItemGateway);
  }

  async execute({
    depositForeignId,
    productForeignId,
  }: FindDepositItemByIdInputDto): Promise<FindDepositItemByIdOutputDto> {
    let depositItem: DepositItem;

    depositItem = await this.depositItemGateway.findById(
      depositForeignId,
      productForeignId,
    );

    const output = this.presentOutput(depositItem);

    return output;
  }

  private presentOutput(
    depositItem: DepositItem,
  ): FindDepositItemByIdOutputDto {
    const output: FindDepositItemByIdOutputDto = {
      depositForeignId: depositItem.depositForeignId,
      productForeignId: depositItem.productForeignId,
      quantity: depositItem.quantity,
    };

    return output;
  }
}
