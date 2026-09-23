import { Client } from "@/domain/entities/client/client";
import { ClientGateway } from "@/domain/entities/client/client.gateway";
import { Usecase } from "@/usecases/usecases";

export type ListClientInputDTO = void;

export type ListClientOutputDTO = {
  clients: {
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
  }[];
};

export class ListClientUsecase implements Usecase<
  ListClientInputDTO,
  ListClientOutputDTO
> {
  private constructor(private readonly clientGateway: ClientGateway) {}

  public static create(clientGateway: ClientGateway) {
    return new ListClientUsecase(clientGateway);
  }

  public async execute(): Promise<ListClientOutputDTO> {
    let clients: Client[];

    clients = await this.clientGateway.list();

    const output = this.presentOutput(clients);

    return output;
  }

  private presentOutput(clients: Client[]): ListClientOutputDTO {
    return  {
        clients: clients.map((client) => {
            return {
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
        }),
    };
  }
}
