import { DebitGateway } from "@/domain/entities/debit/debit.gateway";
import { Usecase } from "../usecases";
import { Debit } from "@/domain/entities/debit/debit";

export type UpdateDebitInputDto = {
  invoiceForeignId: string;
  banckAccuontForeignId: string;
};

export type UpdateDebitOutputDto = {
  id: string;
  instant: string;
  invoiceForeignId: string;
  banckAccuontForeignId: string;
};

export class UpdateDebitUsecase implements Usecase<
  UpdateDebitInputDto,
  UpdateDebitOutputDto
> {
  private constructor(private debitGateway: DebitGateway) {}

  public static create(debitGateway: DebitGateway) {
    return new UpdateDebitUsecase(debitGateway);
  }

  async execute({
    invoiceForeignId,
    banckAccuontForeignId,
  }: UpdateDebitInputDto): Promise<UpdateDebitOutputDto> {
    const updatedDebit = Debit.create(
      undefined,
      undefined,
      invoiceForeignId,
      banckAccuontForeignId,
    );

    await this.debitGateway.save(updatedDebit);

    const output = this.presentOutput(updatedDebit);

    return output;
  }

  private presentOutput(debit: Debit): UpdateDebitOutputDto {
    const output: UpdateDebitOutputDto = {
      id: debit.id,
      instant: debit.instant,
      invoiceForeignId: debit.invoiceForeignId,
      banckAccuontForeignId: debit.banckAccuontForeignId,
    };

    return output;
  }
}
