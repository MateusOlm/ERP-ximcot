import { partnerModuleName } from "@/domain/entities/partner-module/module-name";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";

export type PartnerItemProps = {
  id: string;
  partnerForeignId: string;
  isEnable: boolean;

  partnerType: PartnerType;
};

export class PartnerItem {
  private static readonly applicationModuleName = partnerModuleName;

  private constructor(private props: PartnerItemProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    partnerForeignId: string,
    partnerType: PartnerType,
    isEnable: boolean = true,
  ) {
    return new PartnerItem({ id, partnerForeignId, partnerType, isEnable });
  }

  public get id() {
    return this.props.id;
  }

  public get partnerForeignId() {
    return this.props.partnerForeignId;
  }

  public get partnerType() {
    return this.props.partnerType;
  }

  public get isEnable() {
    return this.props.isEnable;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
