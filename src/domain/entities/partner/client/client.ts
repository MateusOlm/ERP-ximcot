import { Partner, PartnerProps } from "../partner";

export type ClientProps = PartnerProps;

export class Client extends Partner {
  private constructor(props: ClientProps) {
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
  ) {
    return new Client({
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
    });
  }
}
