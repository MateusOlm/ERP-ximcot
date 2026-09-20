export type OperationProps = {
  id: string;
  name: string;
}

export class Operation {
  private constructor(private props: OperationProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
  ) {
    return new Operation({ id, name });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }
}