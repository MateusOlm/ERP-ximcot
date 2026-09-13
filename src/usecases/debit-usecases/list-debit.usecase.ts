import { DebitGateway } from "@/domain/entities/debit/debit.gateway";
import { Usecase } from "../usecases";
import { Debit } from "@/domain/entities/debit/debit";

export type ListDebitInputDto = void;

export type ListDebitOutputDto = {
  debits: {
    id: string;
    instant: string;
    invoiceForeignId: string;
    banckAccuontForeignId: string;
  }[];
};

export class ListDebitUsecase implements Usecase<
  ListDebitInputDto,
  ListDebitOutputDto
> {
  private constructor(private debitGateway: DebitGateway) {}

  public static create(debitGateway: DebitGateway) {
    return new ListDebitUsecase(debitGateway);
  }

  async execute(input: ListDebitInputDto): Promise<ListDebitOutputDto> {
    let debits: Debit[];

    debits = await this.debitGateway.list();

    const output = this.presentOutput(debits);

    return output;
  }

  private presentOutput(debits: Debit[]): ListDebitOutputDto {
    return {
      debits: debits.map((debit) => {
        return {
          id: debit.id,
          instant: debit.instant,
          invoiceForeignId: debit.invoiceForeignId,
          banckAccuontForeignId: debit.banckAccuontForeignId,
        };
      }),
    };
  }
}
