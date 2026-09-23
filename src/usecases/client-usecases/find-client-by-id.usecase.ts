import { Client } from "@/domain/entities/client/client";
import { ClientGateway } from "@/domain/entities/client/client.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindClientByIdInputDTO = {
  id: string;
};

export type FindClientByIdOutputDTO = {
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

export class FindClientByIdUsecase implements Usecase<
  FindClientByIdInputDTO,
  FindClientByIdOutputDTO
> {
  private constructor(private readonly clientGateway: ClientGateway) {}

  public static create(clientGateway: ClientGateway) {
    return new FindClientByIdUsecase(clientGateway);
  }

  public async execute({
    id,
  }: FindClientByIdInputDTO): Promise<FindClientByIdOutputDTO> {
    let client: Client;

    client = await this.clientGateway.findById(id);

    if (!client) {
      throw new ResourceNotFoundError("Not found a client with submitted id");
    }

    const output = this.presentOutput(client);

    return output;
  }

  private presentOutput(client: Client): FindClientByIdOutputDTO {
    const output: FindClientByIdOutputDTO = {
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
