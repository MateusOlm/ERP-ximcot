import { Company } from "../company/company";

export type BranchProps = {
  id: string;
  name: string;
  branchOrder: string;
  
  company: Company;
}

export class Branch {
  private constructor(private props: BranchProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    branchOrder: string,
    company: Company,
  ) {
    return new Branch({id, name, branchOrder, company});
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
  
  public get company() {
    return this.props.company;
  }
}