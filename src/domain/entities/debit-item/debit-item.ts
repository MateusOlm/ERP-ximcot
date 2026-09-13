export type DebitItemProps = {
  id: string;
  buyInstallment: number;
  date: string;
  debitForeignId: string;
}

export class DebitItem {
  private constructor(private props: DebitItemProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    buyInstallment: number,
    date: string,
    debitForeignId: string,
  ) {
    return new DebitItem({id, buyInstallment, date, debitForeignId});
  }

  public get id() {
    return this.props.id;
  }

  public get buyInstallment() {
    return this.props.buyInstallment;
  }

  public get date() {
    return this.props.date;
  }
  
  public get debitForeignId() {
    return this.props.debitForeignId;
  }
}