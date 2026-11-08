export type OperationProps = {
  id: string;
  name: string;
  isInput: boolean;
};

export class Operation {
  private constructor(private props: OperationProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    isInput: boolean,
  ) {
    return new Operation({ id, name, isInput });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public get isInput() {
    return this.props.isInput;
  }
}
