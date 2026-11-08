import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";

export type PartnerItemProps = {
  id: string;
  partnerForeignId: string;

  partnerType: PartnerType;
}

export class PartnerItem {

  private constructor(private props: PartnerItemProps) { }

  public static create(
    id: string = crypto.randomUUID().toString(),
    partnerForeignId: string,
    partnerType: PartnerType,
  ) {
    return new PartnerItem({ id, partnerForeignId, partnerType });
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
}