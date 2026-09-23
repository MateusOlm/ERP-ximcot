import { Client } from "@/domain/entities/client/client";
import { ClientGateway } from "@/domain/entities/client/client.gateway";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";
import { Usecase } from "@/usecases/usecases";

export type CreateClientInputDTO = {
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

export type CreateClientOutputDTO = {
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

export class CreateClientUsecase implements Usecase<
  CreateClientInputDTO,
  CreateClientOutputDTO
> {
  private constructor(private readonly clientGateway: ClientGateway) {}

  public static create(clientGateway: ClientGateway) {
    return new CreateClientUsecase(clientGateway);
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
  }: CreateClientInputDTO): Promise<CreateClientOutputDTO> {
    const existClient = await this.clientGateway.findByDocument(document);

    if (existClient) {
      throw new ResourceAlreadyExistError("Already exist a client with submitted document");
    }
    
    const newClient = Client.create(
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

    await this.clientGateway.save(newClient);

    const output = this.presentOutput(newClient);

    return output;
  }

  private presentOutput(client: Client): CreateClientOutputDTO {
    const output: CreateClientOutputDTO = {
      id: client.id,
      name: client.name,
      companyName: client.companyName,
      document: client.document,
      email: client.email,
      telephone: client.telephone,
      cepCode: client.cepCode,
      street: client.street,
      homeNumber: client.homeNumber,
      state: client.state,
      city: client.city,
      neighborhood: client.neighborhood,
      addressComplementInfo: client.addressComplementInfo,
      additionalAddressInfo: client.additionalAddressInfo,
      isEnable: client.isEnable,
    };

    return output;
  }
}
