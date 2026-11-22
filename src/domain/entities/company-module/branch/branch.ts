import { companyModuleName } from "@/domain/entities/company-module/module-name";
import { Company } from "@/domain/entities/company-module/company/company";

export type BranchProps = {
  id: string;
  name: string;
  branchOrder: string;

  company: Company | string;
};

export class Branch {
  private static readonly applicationModuleName = companyModuleName;
  private constructor(private props: BranchProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    branchOrder: string,
    company: Company | string,
  ) {
    return new Branch({ id, name, branchOrder, company });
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
    return this.props.company as Company;
  }

  public get companyForeignId() {
    return typeof this.props.company === "string"
      ? this.props.company
      : this.props.company.id;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
