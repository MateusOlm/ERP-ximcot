import { Client } from "@/domain/entities/client/client";
import { ClientGateway } from "@/domain/entities/client/client.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type UpdateClientInputDTO = {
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

export type UpdateClientOutputDTO = {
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

export class UpdateClientUsecase implements Usecase<
  UpdateClientInputDTO,
  UpdateClientOutputDTO
> {
  private constructor(private readonly clientGateway: ClientGateway) {}

  public static create(clientGateway: ClientGateway) {
    return new UpdateClientUsecase(clientGateway);
  }

  public async execute({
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
  }: UpdateClientInputDTO): Promise<UpdateClientOutputDTO> {

    const existClient = await this.clientGateway.findById(id);

    if (!existClient) {
      throw new ResourceNotFoundError("Not found a client with submitted id");
    }
    
    const updatedClient = Client.create(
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
    );

    await this.clientGateway.update(updatedClient);

    const output = this.presentOutput(updatedClient);

    return output;
  }

  private presentOutput(client: Client): UpdateClientOutputDTO {
    const output: UpdateClientOutputDTO = {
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
