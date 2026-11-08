import { InvoicePartnerGateway } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners.gateway";
import { Usecase } from "../usecases";
import { InvoicePartner } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners";

export type ListInvoicePartnersInputDTO = void;

export type ListInvoicePartnersOutputDTO = {
  invoicePartners: {
    id: string;
    invoiceForeignId: string;
    partner: {
      id: string;
      name: string;
      companyName: string;
      document: string;
      email: string | null;
      telephone: string | null;
      cepCode: string;
      street: string;
      homeNumber: string;
      state: string;
      city: string;
      neighborhood: string;
      addressComplementInfo: string | null;
      additionalAddressInfo: string | null;
      isEnable: boolean;
    };
  }[];
};

export class ListInvoicePartners implements Usecase<
  ListInvoicePartnersInputDTO,
  ListInvoicePartnersOutputDTO
> {
  private constructor(
    private readonly invoicePartnersGateway: InvoicePartnerGateway,
  ) {}

  public static create(invoicePartnersGateway: InvoicePartnerGateway) {
    return new ListInvoicePartners(invoicePartnersGateway);
  }

  public async execute(input: void): Promise<ListInvoicePartnersOutputDTO> {
    let InvoicePartners: InvoicePartner[];

    InvoicePartners = await this.invoicePartnersGateway.list();

    const output = this.presentOutput(InvoicePartners);

    return output;
  }

  private presentOutput(
    invoicePartners: InvoicePartner[],
  ): ListInvoicePartnersOutputDTO {
    const output: ListInvoicePartnersOutputDTO = {
      invoicePartners: invoicePartners.map((invoicePartner) => {
        return {
          id: invoicePartner.id,
          invoiceForeignId: invoicePartner.inoviceForeignId,
          partner: {
            id: invoicePartner.partner.id,
            name: invoicePartner.partner.name,
            companyName: invoicePartner.partner.companyName,
            document: invoicePartner.partner.document,
            email: invoicePartner.partner.email,
            telephone: invoicePartner.partner.telephone,
            cepCode: invoicePartner.partner.cepCode,
            street: invoicePartner.partner.street,
            homeNumber: invoicePartner.partner.homeNumber,
            state: invoicePartner.partner.state,
            city: invoicePartner.partner.city,
            neighborhood: invoicePartner.partner.neighborhood,
            addressComplementInfo: invoicePartner.partner.addressComplementInfo,
            additionalAddressInfo: invoicePartner.partner.additionalAddressInfo,
            isEnable: invoicePartner.partner.isEnable,
          },
        };
      }),
    };

    return output;
  }
}
