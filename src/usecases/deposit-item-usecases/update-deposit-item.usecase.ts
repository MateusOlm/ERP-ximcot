import { DepositItemGateway } from "@/domain/entities/deposit-items/deposit-item.gateway";
import { Usecase } from "../usecases";
import { DepositItem } from "@/domain/entities/deposit-items/deposit-item";

export type UpdateDepositItemInputDto = {
  depositForeignId: string;
  productForeignId: string;
  quantity: number;
};

export type UpdateDepositItemOutputDto = {
  depositForeignId: string;
  productForeignId: string;
  quantity: number;
};

export class UpdateDepositItemUsecase implements Usecase<
  UpdateDepositItemInputDto,
  UpdateDepositItemOutputDto
> {
  private constructor(private depositItemGateway: DepositItemGateway) {}

  public static create(depositItemGateway: DepositItemGateway) {
    return new UpdateDepositItemUsecase(depositItemGateway);
  }

  async execute({
    depositForeignId,
    productForeignId,
    quantity,
  }: UpdateDepositItemInputDto): Promise<UpdateDepositItemOutputDto> {
    const updateDepositItem = DepositItem.create(
      depositForeignId,
      productForeignId,
      quantity,
    );

    await this.depositItemGateway.save(updateDepositItem);

    const output = this.presentOutput(updateDepositItem);

    return output;
  }

  private presentOutput(depositItem: DepositItem): UpdateDepositItemOutputDto {
    const output: UpdateDepositItemOutputDto = {
      depositForeignId: depositItem.depositForeignId,
      productForeignId: depositItem.productForeignId,
      quantity: depositItem.quantity,
    };

    return output;
  }
}
