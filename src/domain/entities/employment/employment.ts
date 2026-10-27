import { Company } from "../company/company";

export type EmploymentProps = {
  userForeignId: string;
  isEnable: boolean;
  
  company: Company;
}

export class Employment {
  private constructor(private props: EmploymentProps) { }

  public static create(
    userForeignId: string,
    isEnable: boolean = true,
    company: Company,
  ) {
    return new Employment({userForeignId, isEnable, company});
  }

  public get userForeignId() {
    return this.props.userForeignId;
  }

  public get isEnable() {
    return this.props.isEnable;
  }

  public get company() {
    return this.props.company;
  }
}