import { DepositItem } from "@/domain/entities/deposit-items/deposit-item";
import { Usecase } from "../usecases";
import { DepositItemGateway } from "@/domain/entities/deposit-items/deposit-item.gateway";

export type ListDepositItemInputDto = {
  depositForeignId: string;
};

export type ListDepositItemOutputDto = {
  depositItems: {
    depositForeignId: string;
    productForeignId: string;
    quantity: number;
  }[];
};

export class ListDepositItemUsecase implements Usecase<
  ListDepositItemInputDto,
  ListDepositItemOutputDto
> {
  private constructor(private depositItemGateway: DepositItemGateway) {}

  public static create(depositItemGateway: DepositItemGateway) {
    return new ListDepositItemUsecase(depositItemGateway);
  }

  async execute({
    depositForeignId,
  }: ListDepositItemInputDto): Promise<ListDepositItemOutputDto> {
    let depositItems: DepositItem[];

    depositItems = await this.depositItemGateway.list(depositForeignId);

    const output = this.presentOutput(depositItems);

    return output;
  }

  private presentOutput(depositItems: DepositItem[]): ListDepositItemOutputDto {
    return {
      depositItems: depositItems.map((depositItem) => {
        return {
          depositForeignId: depositItem.depositForeignId,
          productForeignId: depositItem.productForeignId,
          quantity: depositItem.quantity,
        };
      }),
    };
  }
}
