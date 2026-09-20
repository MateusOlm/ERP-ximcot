import { DebitGateway } from "@/domain/entities/debit/debit.gateway";
import { Usecase } from "../usecases";
import { Debit } from "@/domain/entities/debit/debit";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindDebitByInvoiceForeignIdInputDto = {
  invoiceForeignId: string;
};

export type FindDebitByInvoiceForeignIdOutputDto = {
  id: string;
  instant: string;
  invoiceForeignId: string;
  banckAccuontForeignId: string;
};

export class FindDebitByInvoiceForeignIdUsecase implements Usecase<
  FindDebitByInvoiceForeignIdInputDto,
  FindDebitByInvoiceForeignIdOutputDto
> {
  private constructor(private debitGateway: DebitGateway) {}

  public static create(debitGateway: DebitGateway) {
    return new FindDebitByInvoiceForeignIdUsecase(debitGateway);
  }

  async execute({
    invoiceForeignId,
  }: FindDebitByInvoiceForeignIdInputDto): Promise<FindDebitByInvoiceForeignIdOutputDto> {
    let debit: Debit;

    debit = await this.debitGateway.findByInvoiceForeignId(invoiceForeignId);

    if (!debit) {
      throw new ResourceNotFoundError("Not found a debit with submitted id");
    }

    const output = this.presentOutput(debit);

    return output;
  }

  private presentOutput(debit: Debit): FindDebitByInvoiceForeignIdOutputDto {
    const output: FindDebitByInvoiceForeignIdOutputDto = {
      id: debit.id,
      instant: debit.instant,
      invoiceForeignId: debit.invoiceForeignId,
      banckAccuontForeignId: debit.banckAccuontForeignId,
    };

    return output;
  }
}
