import { ManufactorGateway } from "@/domain/entities/manufactor/manufactor.gateway";
import { Usecase } from "../usecases";
import { Manufactor } from "@/domain/entities/manufactor/manufactor";

export type ListManufactorInputDto = void;

export type ListManufactorOutputDto = {
  manufactors: {
    id: string;
    name: string;
    document: string;
    email: string | null;
    telephone: string | null;
    }[]
}

export class ListManufactorUsecase implements Usecase<ListManufactorInputDto, ListManufactorOutputDto> {

  private constructor(private manufactorGateway: ManufactorGateway) { }

  public static create(manufactorGateway: ManufactorGateway) {
    return new ListManufactorUsecase(manufactorGateway);
  }

  async execute(): Promise<ListManufactorOutputDto> {

    let manufactors: Manufactor[];

    await this.manufactorGateway.list();

    const output = this.presentOutput(manufactors);

    return output;
  }

  private presentOutput(manufactors: Manufactor[]): ListManufactorOutputDto {
    return {
      manufactors: manufactors.map(manufactor => {
        return {
          id: manufactor.id,
          name: manufactor.name,
          document: manufactor.document,
          email: manufactor.email,
          telephone: manufactor.telephone,
        }
      })
      }
  }
}
