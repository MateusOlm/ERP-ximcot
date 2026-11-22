import { partnerModuleName } from "@/domain/entities/partner-module/module-name";
import {
  Partner,
  PartnerProps,
} from "@/domain/entities/partner-module/partner/partner";
import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";

export type ManufactorProps = PartnerProps;

export class Manufactor extends Partner {
  private static readonly manufactorModuleName = partnerModuleName;

  private constructor(props: ManufactorProps) {
    super(props);
  }

  public static create(
    id: string = crypto.randomUUID().toString(),
    name: string,
    companyName: string,
    document: string,
    email: string | null = null,
    telephone: string | null = null,
    cepCode: string,
    street: string,
    homeNumber: string,
    state: string,
    city: string,
    neighborhood: string,
    addressComplementInfo: string | null = null,
    additionalAddressInfo: string | null = null,
    isEnable: boolean = true,
    partnerItem: PartnerItem[] = [],
  ) {
    return new Manufactor({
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
      partnerItem,
    });
  }

  public static get moduleName(): string {
    return this.manufactorModuleName;
  }
}
