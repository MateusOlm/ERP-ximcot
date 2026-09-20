import { ManufactorGateway } from "@/domain/entities/manufactor/manufactor.gateway";
import { Manufactor } from "@/domain/entities/manufactor/manufactor";
import { Usecase } from "../usecases";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type FindManufactorByIdInputDto = {
  id: string;
}

export type FindManufactorByIdOutputDto = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
}

export class FindManufactorByIdUsecase implements Usecase<FindManufactorByIdInputDto, FindManufactorByIdOutputDto> {

  private constructor(private manufactorGateway: ManufactorGateway) { }

  public static create(manufactorGateway: ManufactorGateway) {
    return new FindManufactorByIdUsecase(manufactorGateway);
  }
  
  async execute({id}: FindManufactorByIdInputDto): Promise<FindManufactorByIdOutputDto> {

    let manufactor: Manufactor;

    manufactor = await this.manufactorGateway.findById(id);

    if(!manufactor) {
      throw new ResourceNotFoundError("Not found a manufactor with submitted id");
    }

    const output = this.presentOutput(manufactor);

    return output;
  }

  private presentOutput(manufactor: Manufactor): FindManufactorByIdOutputDto {
    const output: FindManufactorByIdOutputDto = {
      id: manufactor.id,
      name: manufactor.name,
      document: manufactor.document,
      email: manufactor.email,
      telephone: manufactor.telephone,
    }

    return output;
  }
}