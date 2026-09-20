import { ManufactorGateway } from "@/domain/entities/manufactor/manufactor.gateway";
import { Manufactor } from "@/domain/entities/manufactor/manufactor";
import { Usecase } from "../usecases";
import { ResourceAlreadyExistError } from "@/domain/errors/global-errors/resource-already-exist-error";

export type CreateManufactorInputDto = {
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
};

export type CreateManufactorOutputDto = {
  id: string;
  name: string;
  document: string;
  email: string | null;
  telephone: string | null;
};

export class CreateManufactorUsecase implements Usecase<
  CreateManufactorInputDto,
  CreateManufactorOutputDto
> {
  private constructor(private manufactorGateway: ManufactorGateway) {}

  public static create(manufactorGateway: ManufactorGateway) {
    return new CreateManufactorUsecase(manufactorGateway);
  }

  async execute({
    name,
    document,
    email,
    telephone,
  }: CreateManufactorInputDto): Promise<CreateManufactorOutputDto> {

    const existManufactor = await this.manufactorGateway.findByDocument(document);

    if (existManufactor)  {
      throw new ResourceAlreadyExistError("Already exist a manufactor with submitted document");
    }

    const newManufactor = Manufactor.create(
      undefined,
      name,
      document,
      email,
      telephone,
    );

    await this.manufactorGateway.save(newManufactor);

    const output = this.presentOutput(newManufactor);

    return output;
  }

  private presentOutput(manufactor: Manufactor): CreateManufactorOutputDto {
    const output: CreateManufactorOutputDto = {
      id: manufactor.id,
      name: manufactor.name,
      document: manufactor.document,
      email: manufactor.email,
      telephone: manufactor.telephone,
    };

    return output;
  }
}
