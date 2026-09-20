import { DebitItemGateway } from "@/domain/entities/debit-item/debit-item.gateway";
import { Usecase } from "../usecases";
import { DebitItem } from "@/domain/entities/debit-item/debit-item";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateDebitItemInputDto = {
  id: string;
  buyInstallment: number;
  date: string;
  debitForeignId: string;
};

export type UpdateDebitItemOutputDto = {
  id: string;
  buyInstallment: number;
  date: string;
  debitForeignId: string;
};

export class UpdateDebitItemUsecase implements Usecase<
  UpdateDebitItemInputDto,
  UpdateDebitItemOutputDto
> {
  private constructor(private debitItemGateway: DebitItemGateway) {}

  public static create(debitItemGateway: DebitItemGateway) {
    return new UpdateDebitItemUsecase(debitItemGateway);
  }

  async execute({
    id,
    buyInstallment,
    date,
    debitForeignId,
  }: UpdateDebitItemInputDto): Promise<UpdateDebitItemOutputDto> {
    const existDebitItem = await this.debitItemGateway.findById(id);

    if (!existDebitItem) {
      throw new ResourceNotFoundError("Not found a debit item with submitted id");
    }
    
    const updatedDebitItem = DebitItem.create(
      id,
      buyInstallment,
      date,
      debitForeignId,
    );

    await this.debitItemGateway.save(updatedDebitItem);

    const output = this.presentOutput(updatedDebitItem);

    return output;
  }

  private presentOutput(debitItem: DebitItem): UpdateDebitItemOutputDto {
    const output: UpdateDebitItemOutputDto = {
      id: debitItem.id,
      buyInstallment: debitItem.buyInstallment,
      date: debitItem.date,
      debitForeignId: debitItem.debitForeignId,
    };

    return output;
  }
}
