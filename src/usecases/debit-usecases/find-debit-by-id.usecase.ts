import { DebitGateway } from "@/domain/entities/debit/debit.gateway";
import { Usecase } from "../usecases";
import { Debit } from "@/domain/entities/debit/debit";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindDebitByIdInputDto = {
  id: string;
};

export type FindDebitByIdOutputDto = {
  id: string;
  instant: string;
  invoiceForeignId: string;
  banckAccuontForeignId: string;
};

export class FindDebitByIdUsecase implements Usecase<
  FindDebitByIdInputDto,
  FindDebitByIdOutputDto
> {
  private constructor(private debitGateway: DebitGateway) {}

  public static create(debitGateway: DebitGateway) {
    return new FindDebitByIdUsecase(debitGateway);
  }

  async execute({
    id,
  }: FindDebitByIdInputDto): Promise<FindDebitByIdOutputDto> {
    let debit: Debit;

    debit = await this.debitGateway.findById(id);

    if (!debit) {
      throw new ResourceNotFoundError("Not found a debit with submitted id");
    }

    const output = this.presentOutput(debit);

    return output;
  }

  private presentOutput(debit: Debit): FindDebitByIdOutputDto {
    const output: FindDebitByIdOutputDto = {
      id: debit.id,
      instant: debit.instant,
      invoiceForeignId: debit.invoiceForeignId,
      banckAccuontForeignId: debit.banckAccuontForeignId,
    };

    return output;
  }
}
