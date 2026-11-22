import { Partner } from "@/domain/entities/partner-module/partner/partner";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindPartnerByDocumentInputDTO = {
  document: string;
};

export type FindPartnerByDocumentOutputDTO = {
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
  partnerItems: { id: string; partnerForeignId: string; isEnable: boolean; partnerType: { id: string; name: string } }[];
};

export class FindPartnerByDocumentUsecase implements Usecase<
  FindPartnerByDocumentInputDTO,
  FindPartnerByDocumentOutputDTO
> {
  private constructor(private readonly partnerGateway: PartnerGateway) {}

  public static create(partnerGateway: PartnerGateway) {
    return new FindPartnerByDocumentUsecase(partnerGateway);
  }

  public async execute({
    document,
  }: FindPartnerByDocumentInputDTO): Promise<FindPartnerByDocumentOutputDTO> {
    let partner: Partner;

    partner = await this.partnerGateway.findByDocument(document);

    if (!partner) {
      throw new ResourceNotFoundError("Not found a client with submitted id");
    }

    const output = this.presentOutput(partner);

    return output;
  }

  private presentOutput(partner: Partner): FindPartnerByDocumentOutputDTO {
    const output: FindPartnerByDocumentOutputDTO = {
      id: partner.id,
      name: partner.name,
      companyName: partner.companyName,
      document: partner.document,
      email: partner.email,
      telephone: partner.telephone,
      cepCode: partner.cepCode,
      street: partner.street,
      homeNumber: partner.homeNumber,
      state: partner.state,
      city: partner.city,
      neighborhood: partner.neighborhood,
      addressComplementInfo: partner.addressComplementInfo,
      additionalAddressInfo: partner.additionalAddressInfo,
      isEnable: partner.isEnable,
      partnerItems: partner.partnerItems.map(item => ({ id: item.id, partnerForeignId: partner.id, isEnable: item.isEnable, partnerType: { id: item.partnerType.id, name: item.partnerType.name } })),
    };

    return output;
  }
}
