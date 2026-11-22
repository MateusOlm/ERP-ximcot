import { invoiceModuleName } from "@/domain/entities/invoice-module/module-name";
import { Branch } from "@/domain/entities/company-module/branch/branch";

export type DepositProps = {
  id: string;
  name: string;
  branch: Branch;
};

export class Deposit {
  private static readonly applicationModuleName = invoiceModuleName;
  private constructor(private props: DepositProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    branch: Branch,
  ) {
    return new Deposit({ id, name, branch });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public get branch() {
    return this.props.branch;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
