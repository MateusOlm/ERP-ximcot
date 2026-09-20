import { DebitGateway } from "@/domain/entities/debit/debit.gateway";
import { Usecase } from "../usecases";
import { Debit } from "@/domain/entities/debit/debit";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateDebitInputDto = {
  invoiceForeignId: string;
  banckAccuontForeignId: string;
};

export type CreateDebitOutputDto = {
  id: string;
  instant: string;
  invoiceForeignId: string;
  banckAccuontForeignId: string;
};

export class CreateDebitUsecase implements Usecase<
  CreateDebitInputDto,
  CreateDebitOutputDto
> {
  private constructor(private debitGateway: DebitGateway) {}

  public static create(debitGateway: DebitGateway) {
    return new CreateDebitUsecase(debitGateway);
  }

  async execute({
    invoiceForeignId,
    banckAccuontForeignId,
  }: CreateDebitInputDto): Promise<CreateDebitOutputDto> {
    const existDebit = await this.debitGateway.findByInvoiceForeignId(invoiceForeignId);

    if (existDebit) {
      throw new ResourceAlreadyExistError("Already exist a debit with submitted invoice");
    }
    
    const newDebit = Debit.create(
      undefined,
      undefined,
      invoiceForeignId,
      banckAccuontForeignId,
    );

    await this.debitGateway.save(newDebit);

    const output = this.presentOutput(newDebit);

    return output;
  }

  private presentOutput(debit: Debit): CreateDebitOutputDto {
    const output: CreateDebitOutputDto = {
      id: debit.id,
      instant: debit.instant,
      invoiceForeignId: debit.invoiceForeignId,
      banckAccuontForeignId: debit.banckAccuontForeignId,
    };

    return output;
  }
}
