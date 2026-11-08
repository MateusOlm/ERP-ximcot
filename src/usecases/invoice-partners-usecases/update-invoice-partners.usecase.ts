import { InvoicePartnerGateway } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners.gateway";
import { Usecase } from "../usecases";
import { InvoiceGateway } from "@/domain/entities/invoice-module/invoice/invoice.gateway";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
import { InvoicePartner } from "@/domain/entities/invoice-module/invoice-partners/invoice-partners";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateInvoicePartnersInputDTO = {
  id: string;
  inoviceForeignId: string;
  partnerForeignId: string;
};

export type UpdateInvoicePartnersOutputDTO = {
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

export class UpdateInvoicePartners implements Usecase<
  UpdateInvoicePartnersInputDTO,
  UpdateInvoicePartnersOutputDTO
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
    return new UpdateInvoicePartners(
      invoicePartnersGateway,
      invoiceGateway,
      partnerGateway,
    );
  }

  public async execute({
    id,
    inoviceForeignId,
    partnerForeignId,
  }: UpdateInvoicePartnersInputDTO): Promise<UpdateInvoicePartnersOutputDTO> {

    const [existInvoicePartner, invoice, partner] = await Promise.all([
      this.invoicePartnersGateway.findById(id),
      this.invoiceGateway.findById(inoviceForeignId),
      this.partnerGateway.findById(partnerForeignId)
    ]);

    if (!existInvoicePartner || !invoice || !partner) {
      throw new ResourceNotFoundError("Not found a invoice partner or a invoice or a partner with submitted id");
    }

    const updatedInvoicePartner = InvoicePartner.create(id, inoviceForeignId, partner); 
    
    
    this.invoicePartnersGateway.update(updatedInvoicePartner);

    const output = this.presentOutput(updatedInvoicePartner);

    return output;
  }

  private presentOutput(
    invoicePartner: InvoicePartner,
  ): UpdateInvoicePartnersOutputDTO {
    const output: UpdateInvoicePartnersOutputDTO = {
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

    return output;
  }
}
