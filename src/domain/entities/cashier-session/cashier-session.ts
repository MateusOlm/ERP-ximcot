export type CashierSessionProps = {
  id: string;
  instant: string;
  open: boolean;
}

export class CashierSession {
  private constructor(private props: CashierSessionProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    instant: string = Date.now().toString(),
    open: boolean,
  ) {
    return new CashierSession({id, instant, open});
  }

  public get id() {
    return this.props.id;
  }

  public get instant() {
    return this.props.instant;
  }

  public get open() {
    return this.props.open;
  }
}