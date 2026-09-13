export type ModuleProps = {
  id: string;
  applicationModule: string;
};

export class Module {
  private constructor(private props: ModuleProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    applicationModule: string,
  ) {
    return new Module({ id, applicationModule });
  }

  public get id(): string {
    return this.props.id;
  }

  public get applicationModule(): string {
    return this.props.applicationModule;
  }
}
