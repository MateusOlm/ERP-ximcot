import { DebitItemGateway } from "@/domain/entities/debit-item/debit-item.gateway";
import { Usecase } from "../usecases";
import { DebitItem } from "@/domain/entities/debit-item/debit-item";

export type CreateDebitItemInputDto = {
  buyInstallment: number;
  date: string;
  debitForeignId: string;
};

export type CreateDebitItemOutputDto = {
  id: string;
  buyInstallment: number;
  date: string;
  debitForeignId: string;
};

export class CreateDebitItemUsecase implements Usecase<
  CreateDebitItemInputDto,
  CreateDebitItemOutputDto
> {
  private constructor(private debitItemGateway: DebitItemGateway) {}

  public static create(debitItemGateway: DebitItemGateway) {
    return new CreateDebitItemUsecase(debitItemGateway);
  }

  async execute({
    buyInstallment,
    date,
    debitForeignId,
  }: CreateDebitItemInputDto): Promise<CreateDebitItemOutputDto> {
    const newDebitItem = DebitItem.create(
      undefined,
      buyInstallment,
      date,
      debitForeignId,
    );

    await this.debitItemGateway.save(newDebitItem);

    const output = this.presentOutput(newDebitItem);

    return output;
  }

  private presentOutput(debitItem: DebitItem): CreateDebitItemOutputDto {
    const output: CreateDebitItemOutputDto = {
      id: debitItem.id,
      buyInstallment: debitItem.buyInstallment,
      date: debitItem.date,
      debitForeignId: debitItem.debitForeignId,
    };

    return output;
  }
}
