import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { Partner } from "@/domain/entities/partner-module/partner/partner";
import { PartnerGateway } from "@/domain/entities/partner-module/partner/partner.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdatePartnerInputDTO = {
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

export type UpdatePartnerOutputDTO = {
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

export class UpdatePartnerUsecase
  implements Usecase<UpdatePartnerInputDTO, UpdatePartnerOutputDTO>
{
  private authorizationGateway!: PermissionGateway;
  private constructor(private readonly partnerGateway: PartnerGateway) {}

  public static create(
    partnerGateway: PartnerGateway,
    authorizationGateway: PermissionGateway,
  ) {
    const usecase = new UpdatePartnerUsecase(partnerGateway);
    usecase.authorizationGateway = authorizationGateway;
    return usecase;
  }

  public async execute(
    {
      id,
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
      isEnable,
    }: UpdatePartnerInputDTO,
    authenticatedUsername?: string,
  ): Promise<UpdatePartnerOutputDTO> {
    const [existPartner, permission] = await Promise.all([
      this.partnerGateway.findById(id),
      this.authorizationGateway.canAccessModule(
        authenticatedUsername ?? "",
        Partner.moduleName,
        "PUT",
      ),
    ]);

    if (!permission) {
      throw new PermissionDenied("The user can not access this module");
    }

    if (!existPartner) {
      throw new ResourceNotFoundError(
        "Not found a Enterprise with submitted id",
      );
    }

    const updatedPartner = Partner.create(
      id,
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
      isEnable,
      existPartner.partnerItems,
    );

    await this.partnerGateway.update(updatedPartner);

    const output = this.presentOutput(updatedPartner);

    return output;
  }

  private presentOutput(partner: Partner): UpdatePartnerOutputDTO {
    const output: UpdatePartnerOutputDTO = {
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
