import { ManufactorGateway } from "@/domain/entities/manufactor/manufactor.gateway";
import { Manufactor } from "@/domain/entities/manufactor/manufactor";
import { Usecase } from "../usecases";
import { ResourceNotFoundError } from "@/domain/errors/global-errors/resource-not-found-error";

export type UpdateManufactorInputDto = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
};

export type UpdateManufactorOutputDto = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
};

export class UpdateManufactorUsecase implements Usecase<
  UpdateManufactorInputDto,
  UpdateManufactorOutputDto
> {
  private constructor(private manufactorGateway: ManufactorGateway) {}

  public static create(manufactorGateway: ManufactorGateway) {
    return new UpdateManufactorUsecase(manufactorGateway);
  }

  async execute({
    id,
    document,
    email,
    name,
    telephone,
  }: UpdateManufactorInputDto): Promise<UpdateManufactorOutputDto> {

    const existManufactor = await this.manufactorGateway.findById(id);

    if (!existManufactor) {
      throw new ResourceNotFoundError("Not found a manufactor with submitted id");
    }

    const updatedManufactor = Manufactor.create(
      id,
      name,
      document,
      email,
      telephone,
    );

    await this.manufactorGateway.save(updatedManufactor);

    const output = this.presentOutput(updatedManufactor);

    return output;
  }

  private presentOutput(manufactor: Manufactor): UpdateManufactorOutputDto {
    const output: UpdateManufactorOutputDto = {
      id: manufactor.id,
      name: manufactor.name,
      document: manufactor.document,
      email: manufactor.email,
      telephone: manufactor.telephone,
    };

    return output;
  }
}
