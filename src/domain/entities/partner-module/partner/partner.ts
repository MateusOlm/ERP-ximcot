import { partnerModuleName } from "@/domain/entities/partner-module/module-name";
import { PartnerItem } from "@/domain/entities/partner-module/partner-item/partner-item";
import { digitsOnly, optionalDigits, optionalEmail } from "@/domain/entities/field-format";

export type PartnerProps = {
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

  partnerItem: PartnerItem[];
};

export class Partner {
  private static readonly applicationModuleName = partnerModuleName;

  protected constructor(private props: PartnerProps) {
    this.props.document = digitsOnly(props.document, "document");
    this.props.telephone = optionalDigits(props.telephone, "telephone");
    this.props.email = optionalEmail(props.email);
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
    partnerItem: PartnerItem[],
  ) {
    return new Partner({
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

  public get id(): string {
    return this.props.id;
  }

  public get name(): string {
    return this.props.name;
  }

  public get companyName(): string {
    return this.props.companyName;
  }

  public get document(): string {
    return this.props.document;
  }

  public get email(): string | null {
    return this.props.email;
  }

  public get telephone(): string | null {
    return this.props.telephone;
  }

  public get cepCode(): string {
    return this.props.cepCode;
  }

  public get street(): string {
    return this.props.street;
  }

  public get homeNumber(): string {
    return this.props.homeNumber;
  }

  public get state(): string {
    return this.props.state;
  }

  public get city(): string {
    return this.props.city;
  }

  public get neighborhood(): string {
    return this.props.neighborhood;
  }

  public get addressComplementInfo(): string | null {
    return this.props.addressComplementInfo;
  }

  public get additionalAddressInfo(): string | null {
    return this.props.additionalAddressInfo;
  }

  public get isEnable(): boolean {
    return this.props.isEnable;
  }

  public get partnerItems(): PartnerItem[] {
    return this.props.partnerItem;
  }

  public static get moduleName(): string {
    return this.applicationModuleName;
  }
}
