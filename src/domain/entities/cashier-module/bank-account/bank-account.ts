import { cashierModuleName } from "@/domain/entities/cashier-module/module-name";
import { Branch } from "@/domain/entities/company-module/branch/branch";

export type BankAccountProps = {
  id: string;
  bank: string;
  branch: Branch;
};

export class BankAccount {
  private static readonly applicationModuleName = cashierModuleName;
  private constructor(private props: BankAccountProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    bank: string,
    branch: Branch,
  ) {
    return new BankAccount({
      id,
      bank,
      branch,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get bank(): string {
    return this.props.bank;
  }

  public get branch(): Branch {
    return this.props.branch;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
