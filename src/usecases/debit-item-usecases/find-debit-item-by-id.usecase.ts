import { DebitItemGateway } from "@/domain/entities/debit-item/debit-item.gateway";
import { Usecase } from "../usecases";
import { DebitItem } from "@/domain/entities/debit-item/debit-item";

export type FindDebitItemByIdInputDto = {
  id: string;
};

export type FindDebitItemByIdOutputDto = {
  id: string;
  buyInstallment: number;
  date: string;
  debitForeignId: string;
};

export class FindDebitItemByIdUsecase implements Usecase<
  FindDebitItemByIdInputDto,
  FindDebitItemByIdOutputDto
> {
  private constructor(private debitItemGateway: DebitItemGateway) {}

  public static create(debitItemGateway: DebitItemGateway) {
    return new FindDebitItemByIdUsecase(debitItemGateway);
  }

  async execute({
    id,
  }: FindDebitItemByIdInputDto): Promise<FindDebitItemByIdOutputDto> {
    let debitItem: DebitItem;

    debitItem = await this.debitItemGateway.findById(id);

    const output = this.presentOutput(debitItem);

    return output;
  }

  private presentOutput(debitItem: DebitItem): FindDebitItemByIdOutputDto {
    const output: FindDebitItemByIdOutputDto = {
      id: debitItem.id,
      buyInstallment: debitItem.buyInstallment,
      date: debitItem.date,
      debitForeignId: debitItem.debitForeignId,
    };

    return output;
  }
}
