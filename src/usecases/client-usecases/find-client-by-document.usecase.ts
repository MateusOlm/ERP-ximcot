import { Client } from "@/domain/entities/client/client";
import { ClientGateway } from "@/domain/entities/client/client.gateway";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";
import { Usecase } from "@/usecases/usecases";

export type FindClientByDocumentInputDTO = {
  document: string;
};

export type FindClientByDocumentOutputDTO = {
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

export class FindClientByDocumentUsecase implements Usecase<
  FindClientByDocumentInputDTO,
  FindClientByDocumentOutputDTO
> {
  private constructor(private readonly clientGateway: ClientGateway) {}

  public static create(clientGateway: ClientGateway) {
    return new FindClientByDocumentUsecase(clientGateway);
  }

  public async execute({
    document,
  }: FindClientByDocumentInputDTO): Promise<FindClientByDocumentOutputDTO> {
    let client: Client;

    client = await this.clientGateway.findByDocument(document);

    if (!client) {
      throw new ResourceNotFoundError("Not found a client with submitted id");
    }

    const output = this.presentOutput(client);

    return output;
  }

  private presentOutput(client: Client): FindClientByDocumentOutputDTO {
    const output: FindClientByDocumentOutputDTO = {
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
