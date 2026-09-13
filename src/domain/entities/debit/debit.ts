export type DebitProps = {
  id: string;
  instant: string;
  invoiceForeignId: string;
  banckAccuontForeignId: string;
}

export class Debit {
  private constructor(private props: DebitProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    instant: string = Date.now().toString(),
    invoiceForeignId: string,
    banckAccuontForeignId: string,
  ) {
    return new Debit({id, instant, invoiceForeignId, banckAccuontForeignId});
  }

  public get id() {
    return this.props.id;
  }

  public get instant() {
    return this.props.instant;
  }

  public get invoiceForeignId() {
    return this.props.invoiceForeignId;
  }
  
  public get banckAccuontForeignId() {
    return this.props.banckAccuontForeignId;
  }
}