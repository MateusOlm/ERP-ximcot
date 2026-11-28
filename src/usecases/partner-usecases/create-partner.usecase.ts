import { digitsOnly } from "@/domain/entities/field-format";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { PartnerType } from "@/domain/entities/partner-module/partner-type/partner-type";
import { PartnerTypeGateway } from "@/domain/entities/partner-module/partner-type/partner-type.gateway";
import { Partner } from "@/domain/entities/partner-module/partner/partner";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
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
  partnerTypeForeignId: string[];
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
  partnerItems: {
    id: string;
    partnerForeignId: string;
    isEnable: boolean;
    partnerType: { id: string; name: string };
  }[];
};

export class CreatePartnerUsecase
  implements Usecase<CreatePartnerInputDTO, CreatePartnerOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(
    private readonly partnerGateway: PartnerGateway,
    private readonly partnerTypeGateway: PartnerTypeGateway,
  ) {}

  public static create(
    partnerGateway: PartnerGateway,
    partnerTypeGateway: PartnerTypeGateway,

    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new CreatePartnerUsecase(
      partnerGateway,
      partnerTypeGateway,
    );
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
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
      partnerTypeForeignId,
    }: CreatePartnerInputDTO,
    authenticatedUsername?: string,
  ): Promise<CreatePartnerOutputDTO> {
    const [existPartner, permission] = await Promise.all([
      this.partnerGateway.findByDocument(digitsOnly(document, "document")),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Partner.moduleName,
        "POST",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (existPartner) {
      throw new ResourceAlreadyExistError(
        "Already exist a enterprise with submitted document",
      );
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
      [],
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
      partnerItems: partner.partnerItems.map((item) => ({
        id: item.id,
        partnerForeignId: partner.id,
        isEnable: item.isEnable,
        partnerType: { id: item.partnerType.id, name: item.partnerType.name },
      })),
    };

    return output;
  }
}
