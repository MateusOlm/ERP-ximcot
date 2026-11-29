export interface Usecase<InputDto, OutputDto> {
  execute(input: InputDto, authenticatedUsername?: string): Promise<OutputDto>;
}
