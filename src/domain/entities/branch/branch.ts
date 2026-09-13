export type BranchProps = {
  id: string;
  name: string;
  branchOrder: string;
}

export class Branch {
  private constructor(private props: BranchProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    branchOrder: string,
  ) {
    return new Branch({id, name, branchOrder});
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public get branchOrder() {
    return this.props.branchOrder;
  }
}