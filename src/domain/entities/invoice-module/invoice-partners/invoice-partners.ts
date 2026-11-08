import { Invoice } from "@/domain/entities/invoice-module/invoice/invoice";
import { Partner } from "@/domain/entities/partner-module/partner/partner";

export type InvoicePartnerProps = {
  id: string;
  inoviceForeignId: string;

  partner: Partner;
};

export class InvoicePartner {
  private constructor(private props: InvoicePartnerProps) {}

  public static create(
    id: string = crypto.randomUUID().toString(),
    inoviceForeignId: string,
    partner: Partner,
  ) {
    return new InvoicePartner({
      id,
      inoviceForeignId,
      partner,
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get inoviceForeignId(): string {
    return this.props.inoviceForeignId;
  }

  public get partner(): Partner {
    return this.props.partner;
  }
}
