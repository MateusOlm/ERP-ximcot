import { ArtificialIntelligenceGateway } from "@/domain/entities/artificial-intelligence-module/artificial-intelligence.gateway";
import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";
import { CredentialInvalidError } from "@/domain/errors/global-errors/credential-invalid-error";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";
import { BranchTokenUsecase } from "@/usecases/auth-usecases/branch-token.usecase";
import { Usecase } from "../usecases";

export type PromptUsecaseInputDto = { branchForeignId: string; prompt: string };
export type PromptUsecaseOutputDto = { answer: string };

export class PromptUsecase implements Usecase<
  PromptUsecaseInputDto,
  PromptUsecaseOutputDto
> {
  private constructor(
    private readonly artificialIntelligenceGateway: ArtificialIntelligenceGateway,
    private readonly permissionGateway: PermissionGateway,
    private readonly branchTokenUsecase: BranchTokenUsecase,
  ) {}

  public static create(
    artificialIntelligenceGateway: ArtificialIntelligenceGateway,
    permissionGateway: PermissionGateway,
    branchTokenUsecase: BranchTokenUsecase,
  ) {
    return new PromptUsecase(
      artificialIntelligenceGateway,
      permissionGateway,
      branchTokenUsecase,
    );
  }

  async execute(
    { prompt, branchForeignId }: PromptUsecaseInputDto,
    authenticatedUsername?: string,
  ): Promise<PromptUsecaseOutputDto> {
    if (!authenticatedUsername || !branchForeignId)
      throw new CredentialInvalidError(
        "Authenticated user and branch are required",
      );
    if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 10_000)
      throw new RangeError(
        "Prompt must contain between 1 and 10000 characters",
      );
    if (
      !(await this.permissionGateway.canAccessModule(
        authenticatedUsername,
        "IA",
        "GET",
      ))
    ) {
      throw new PermissionDenied(
        "The user can not access artificial intelligence",
      );
    }
    // Revalidate employment, even if the user still holds an older branch token.
    const branch = await this.branchTokenUsecase.execute({
      id: branchForeignId,
      username: authenticatedUsername,
    });
    const answer = await this.artificialIntelligenceGateway.ask(
      prompt.trim(),
      authenticatedUsername,
      branch.id,
      branch.companyForeignId,
    );
    return { answer };
  }
}
