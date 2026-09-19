export class ResourceNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "Resource not found";
  }
}