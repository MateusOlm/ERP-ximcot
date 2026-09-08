import { DepositItemGateway } from "@/domain/entities/deposit-items/deposit-item.gateway";
import { Usecase } from "../usecases";
import { DepositItem } from "@/domain/entities/deposit-items/deposit-item";

export type CreateDepositItemInputDto = {
  depositForeignId: string;
  productForeignId: string;
  quantity: number;
};

export type CreateDepositItemOutputDto = {
  depositForeignId: string;
  productForeignId: string;
  quantity: number;
};

export class CreateDepositItemUsecase implements Usecase<CreateDepositItemInputDto, CreateDepositItemOutputDto> {

  private constructor(private depositItemGateway: DepositItemGateway) { }

  public static create(depositItemGateway: DepositItemGateway) {
    return new CreateDepositItemUsecase(depositItemGateway);
  }
  
  async execute({depositForeignId, productForeignId, quantity}: CreateDepositItemInputDto): Promise<CreateDepositItemOutputDto> {

    const newDepositItem = DepositItem.create(depositForeignId, productForeignId, quantity)

    await this.depositItemGateway.save(newDepositItem);

    const output = this.presentOutput(newDepositItem);

    return output;
  }

  private presentOutput(depositItem: DepositItem): CreateDepositItemOutputDto {
    const output: CreateDepositItemOutputDto = {
      depositForeignId: depositItem.depositForeignId,
      productForeignId: depositItem.productForeignId,
      quantity: depositItem.quantity,
    }

    return output;
  }
}