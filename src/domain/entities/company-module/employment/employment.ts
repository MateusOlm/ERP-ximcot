import { Company } from "@/domain/entities/company-module/company/company";

export type EmploymentProps = {
  userForeignId: string;
  isEnable: boolean;
  
  company: Company | string;
}

export class Employment {
  private constructor(private props: EmploymentProps) { }

  public static create(
    userForeignId: string,
    isEnableOrCompany: boolean | Company | string = true,
    company?: Company | string,
  ) {
    const isEnable = typeof isEnableOrCompany === "boolean" ? isEnableOrCompany : true;
    const resolvedCompany = typeof isEnableOrCompany === "boolean" ? company! : isEnableOrCompany;
    return new Employment({ userForeignId, isEnable, company: resolvedCompany });
  }

  public get userForeignId() {
    return this.props.userForeignId;
  }

  public get isEnable() {
    return this.props.isEnable;
  }

  public get company() {
    return this.props.company as Company;
  }

  public get companyForeignId() {
    return typeof this.props.company === "string"
      ? this.props.company
      : this.props.company.id;
  }
}
