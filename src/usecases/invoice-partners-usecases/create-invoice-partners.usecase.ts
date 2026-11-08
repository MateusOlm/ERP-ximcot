import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { Usecase } from "../usecases";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { InvoicePartnerGateway } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners.gateway";
import { InvoicePartner } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners";

export type CreateInvoicePartnersInputDTO = {
  inoviceForeignId: string;
  partnerForeignId: string;
};

export type CreateInvoicePartnersOutputDTO = {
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
};

export class CreateInvoicePartners implements Usecase<
  CreateInvoicePartnersInputDTO,
  CreateInvoicePartnersOutputDTO
> {
  private constructor(
    private readonly invoicePartnersGateway: InvoicePartnerGateway,
    private readonly invoiceGateway: InvoiceGateway,
    private readonly partnerGateway: PartnerGateway,
  ) {}

  public static create(
    invoicePartnersGateway: InvoicePartnerGateway,
    invoiceGateway: InvoiceGateway,
    partnerGateway: PartnerGateway,
  ) {
    return new CreateInvoicePartners(
      invoicePartnersGateway,
      invoiceGateway,
      partnerGateway,
    );
  }

  public async execute({
    inoviceForeignId,
    partnerForeignId,
  }: CreateInvoicePartnersInputDTO): Promise<CreateInvoicePartnersOutputDTO> {
    const [invoice, partner] = await Promise.all([
      this.invoiceGateway.findById(inoviceForeignId),
      this.partnerGateway.findById(partnerForeignId),
    ]);

    if (!invoice || !partner) {
      throw new ResourceNotFoundError(
        "Not found a invoice or a partner with submitted id",
      );
    }

    const newInvoicePartners = InvoicePartner.create(
      undefined,
      inoviceForeignId,
      partner,
    );

    await this.invoicePartnersGateway.save(newInvoicePartners);

    const output = this.presentOutput(newInvoicePartners);

    return output;
  }

  private presentOutput(
    invoicePartner: InvoicePartner,
  ): CreateInvoicePartnersOutputDTO {
    const output: CreateInvoicePartnersOutputDTO = {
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
            isEnable: invoicePartner.partner.isEnable
        }
    };

    return output;
  }
}