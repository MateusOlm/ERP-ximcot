export type BranchProps = {
  id: string;
  name: string;
  branchOrder: string;
  companyForeignId: string;
}

export class Branch {
  private constructor(private props: BranchProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    branchOrder: string,
    companyForeignId: string,
  ) {
    return new Branch({id, name, branchOrder, companyForeignId});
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
  
  public get companyForeignId() {
    return this.props.companyForeignId;
  }
}