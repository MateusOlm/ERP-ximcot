export type EmploymentProps = {
  userForeignId: string;
  companyForeignId: string;
  isEnable: boolean;
}

export class Employment {
  private constructor(private props: EmploymentProps) { }

  public static create(
    userForeignId: string,
    companyForeignId: string,
    isEnable: boolean = true,
  ) {
    return new Employment({userForeignId, companyForeignId, isEnable});
  }

  public get userForeignId() {
    return this.props.userForeignId;
  }

  public get companyForeignId() {
    return this.props.companyForeignId;
  }

  public get isEnable() {
    return this.props.isEnable;
  }
}