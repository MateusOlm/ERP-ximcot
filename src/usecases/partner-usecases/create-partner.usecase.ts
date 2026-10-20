import { Partner } from "@/domain/entities/partner/partner";
import { PartnerGateway } from "@/domain/entities/partner/partner.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { Usecase } from "@/usecases/usecases";

export type CreatePartnerInputDTO = {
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
};

export type CreatePartnerOutputDTO = {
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

export class CreatePartnerUsecase implements Usecase<
  CreatePartnerInputDTO,
  CreatePartnerOutputDTO
> {
  private constructor(private readonly partnerGateway: PartnerGateway) {}

  public static create(partnerGateway: PartnerGateway) {
    return new CreatePartnerUsecase(partnerGateway);
  }

  public async execute({
    name,
    companyName,
    document,
    email,
    telephone,
    cepCode,
    street,
    homeNumber,
    state,
    city,
    neighborhood,
    addressComplementInfo,
    additionalAddressInfo,
  }: CreatePartnerInputDTO): Promise<CreatePartnerOutputDTO> {
    const existPartner = await this.partnerGateway.findByDocument(document);

    if (existPartner) {
      throw new ResourceAlreadyExistError("Already exist a enterprise with submitted document");
    }
    
    const newPartner = Partner.create(
      undefined,
      name,
      companyName,
      document,
      email,
      telephone,
      cepCode,
      street,
      homeNumber,
      state,
      city,
      neighborhood,
      addressComplementInfo,
      additionalAddressInfo,
      true,
    );

    await this.partnerGateway.save(newPartner);

    const output = this.presentOutput(newPartner);

    return output;
  }

  private presentOutput(partner: Partner): CreatePartnerOutputDTO {
    const output: CreatePartnerOutputDTO = {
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
    };

    return output;
  }
}
