import { makeApi } from "./factory/api.factory";

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST?.trim() || "127.0.0.1";

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required to start the backend");
}

const api = makeApi();
api.start(port, host);
