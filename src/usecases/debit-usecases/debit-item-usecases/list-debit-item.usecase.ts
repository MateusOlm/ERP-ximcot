import { DebitItemGateway } from "@/domain/entities/debit-item/debit-item.gateway";
import { Usecase } from "../usecases";
import { DebitItem } from "@/domain/entities/debit-item/debit-item";

export type ListDebitItemInputDto = void;

export type ListDebitItemOutputDto = {
  debitItems: {
    id: string;
    buyInstallment: number;
    date: string;
    debitForeignId: string;
  }[];
};

export class ListDebitItemUsecase implements Usecase<
  ListDebitItemInputDto,
  ListDebitItemOutputDto
> {
  private constructor(private debitItemGateway: DebitItemGateway) {}

  public static create(debitItemGateway: DebitItemGateway) {
    return new ListDebitItemUsecase(debitItemGateway);
  }

  async execute(input: ListDebitItemInputDto): Promise<ListDebitItemOutputDto> {
    let debitItems: DebitItem[];

    debitItems = await this.debitItemGateway.list();

    const output = this.presentOutput(debitItems);

    return output;
  }

  private presentOutput(debitItems: DebitItem[]): ListDebitItemOutputDto {
    return {
      debitItems: debitItems.map((debitItem) => {
        return {
          id: debitItem.id,
          buyInstallment: debitItem.buyInstallment,
          date: debitItem.date,
          debitForeignId: debitItem.debitForeignId,
        };
      }),
    };
  }
}
