export interface ArtificialIntelligenceGateway {
  ask(prompt: string, username: string, branchForeignId: string, companyForeignId: string): Promise<string>;
}