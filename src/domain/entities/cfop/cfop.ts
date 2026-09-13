export type CfopProps = {
  id: string;
  name: string;
  cfopNumer: string;
}

export class Cfop {
  private constructor(private props: CfopProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    cfopNumer: string,
  ) {
    return new Cfop({ id, name, cfopNumer });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public get cfopNumer() {
    return this.props.cfopNumer;
  }
}