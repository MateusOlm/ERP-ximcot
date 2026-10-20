import { Partner, PartnerProps } from "../partner";

export type TransporterProps = PartnerProps;

export class Transporter extends Partner {
  private constructor(props: TransporterProps) {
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
    return new Transporter({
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
