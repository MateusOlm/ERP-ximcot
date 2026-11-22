import { partnerModuleName } from "@/domain/entities/partner-module/module-name";

export type PartnerTypeProps = {
  id: string;
  name: string;
};

export class PartnerType {
  private static readonly applicationModuleName = partnerModuleName;

  private constructor(private props: PartnerTypeProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
  ) {
    return new PartnerType({
      id,
      name,
    });
  }

  public get id() {
    return this.props.id;
  }

  public get name() {
    return this.props.name;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
