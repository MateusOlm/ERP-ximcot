import { companyModuleName } from "@/domain/entities/company-module/module-name";
import { Branch } from "@/domain/entities/company-module/branch/branch";

export type EmploymentProps = {
  userForeignId: string;
  isEnable: boolean;
  branch: Branch;
};

export class Employment {
  private static readonly applicationModuleName = companyModuleName;
  private constructor(private props: EmploymentProps) {}

  public static create(
    userForeignId: string,
    isEnable: boolean,
    branch: Branch,
  ) {
    return new Employment({ userForeignId, isEnable, branch });
  }

  public get userForeignId() {
    return this.props.userForeignId;
  }

  public get isEnable() {
    return this.props.isEnable;
  }

  public get branch() {
    return this.props.branch;
  }

  public get branchForeignId() {
    return this.props.branch.id;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
