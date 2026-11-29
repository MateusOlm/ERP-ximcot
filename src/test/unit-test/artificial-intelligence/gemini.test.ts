import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Fastify from "fastify";
import { Gemini } from "@/infrastructure/artificial-intelligence/gemini/gemini";
import { makeGeminiTools } from "@/main/factory/gemini-tools.factory";
import { PromptUsecase } from "@/usecases/artificial-intelligence-usecase/prompt.usecase";
import { PromptRoute } from "@/infrastructure/api/fastify/routes/artificial-intelligence-module/prompt.route";
import { ApiFastify } from "@/infrastructure/api/fastify/api.fastify";
import { PermissionDenied } from "@/domain/errors/global-errors/permission-denied-error";

const { generateContent } = vi.hoisted(() => ({ generateContent: vi.fn() }));
vi.mock("@google/genai", () => ({ GoogleGenAI: class { models = { generateContent }; } }));
const context = { username: "maria", branchForeignId: "branch-1", companyForeignId: "company-1" };

beforeEach(() => { vi.clearAllMocks(); vi.stubEnv("IA_KEY", "test-key"); });
afterEach(() => vi.unstubAllEnvs());

function promptSetup() {
  const ask = vi.fn().mockResolvedValue("Resposta do ERP");
  const canAccessModule = vi.fn().mockResolvedValue(true);
  const execute = vi.fn().mockResolvedValue({ id: context.branchForeignId, companyForeignId: context.companyForeignId });
  const usecase = PromptUsecase.create({ ask }, { canAccessModule } as never, { execute } as never);
  return { ask, canAccessModule, execute, usecase };
}

describe("Prompt authorization", () => {
  it("checks IA/GET and employment before calling Gemini with server context", async () => {
    const setup = promptSetup();
    await expect(setup.usecase.execute({ prompt: " produtos ", branchForeignId: context.branchForeignId }, context.username)).resolves.toEqual({ answer: "Resposta do ERP" });
    expect(setup.canAccessModule).toHaveBeenCalledWith("maria", "IA", "GET");
    expect(setup.execute).toHaveBeenCalledWith({ id: "branch-1", username: "maria" });
    expect(setup.ask).toHaveBeenCalledWith("produtos", "maria", "branch-1", "company-1");
  });
  it("denies IA permission before accessing Gemini or employment", async () => {
    const setup = promptSetup(); setup.canAccessModule.mockResolvedValue(false);
    await expect(setup.usecase.execute({ prompt: "produtos", branchForeignId: "branch-1" }, "maria")).rejects.toBeInstanceOf(PermissionDenied);
    expect(setup.ask).not.toHaveBeenCalled(); expect(setup.execute).not.toHaveBeenCalled();
  });
  it("denies expired employment and missing authentication", async () => {
    const setup = promptSetup(); setup.execute.mockRejectedValue(new PermissionDenied("denied"));
    await expect(setup.usecase.execute({ prompt: "produtos", branchForeignId: "branch-1" }, "maria")).rejects.toBeInstanceOf(PermissionDenied);
    await expect(setup.usecase.execute({ prompt: "produtos", branchForeignId: "branch-1" })).rejects.toThrow();
    expect(setup.ask).not.toHaveBeenCalled();
  });
  it.each(["", " ", "a".repeat(10001)])("rejects invalid prompt length", async prompt => {
    const setup = promptSetup();
    await expect(setup.usecase.execute({ prompt, branchForeignId: "branch-1" }, "maria")).rejects.toBeInstanceOf(RangeError);
    expect(setup.ask).not.toHaveBeenCalled();
  });
});

describe("Gemini function calling", () => {
  it("executes all calls, awaits results and preserves complete model content", async () => {
    const modelContent = { role: "model", parts: [
      { thoughtSignature: "signature", functionCall: { name: "get_products", id: "a", args: {} } },
      { functionCall: { name: "get_products", id: "b", args: {} } },
    ] };
    generateContent.mockResolvedValueOnce({ candidates: [{ content: modelContent }], functionCalls: modelContent.parts.map(part => part.functionCall) }).mockResolvedValueOnce({ text: "Há produtos disponíveis." });
    const execute = vi.fn().mockResolvedValue({ products: [] });
    const gemini = Gemini.create([{ declaration: { name: "get_products" }, execute }]);
    expect(await gemini.ask("produtos", "maria", "branch-1", "company-1")).toBe("Há produtos disponíveis.");
    expect(execute).toHaveBeenCalledTimes(2); expect(execute).toHaveBeenCalledWith({}, context);
    const request = generateContent.mock.calls[1][0];
    expect(request.contents[1]).toEqual(modelContent);
    expect(request.contents[2].parts).toEqual([
      { functionResponse: { name: "get_products", id: "a", response: { result: { products: [] } } } },
      { functionResponse: { name: "get_products", id: "b", response: { result: { products: [] } } } },
    ]);
    expect(request.config.systemInstruction).toContain(JSON.stringify(context));
    expect(request.config.systemInstruction).toContain("exclusivamente de assuntos do ERP");
  });
  it("blocks unknown tools and hides internal query failures", async () => {
    const calls = [{ name: "delete_product", args: {} }, { name: "get_products", args: {} }];
    generateContent.mockResolvedValueOnce({ candidates: [{ content: { role: "model", parts: calls.map(functionCall => ({ functionCall })) } }], functionCalls: calls }).mockResolvedValueOnce({ text: "Acesso negado" });
    const execute = vi.fn().mockRejectedValue(new Error("secret database connection"));
    await Gemini.create([{ declaration: { name: "get_products" }, execute }]).ask("delete", "maria", "branch-1", "company-1");
    const response = JSON.stringify(generateContent.mock.calls[1][0].contents[2]);
    expect(response).toContain("não autorizada"); expect(response).not.toContain("secret"); expect(execute).toHaveBeenCalledTimes(1);
  });
  it("terminates repeated function calls", async () => {
    const functionCall = { name: "get_products", args: {} };
    generateContent.mockResolvedValue({ candidates: [{ content: { role: "model", parts: [{ functionCall }] } }], functionCalls: [functionCall] });
    const answer = await Gemini.create([{ declaration: { name: "get_products" }, execute: vi.fn() }]).ask("produtos", "maria", "branch-1", "company-1");
    expect(answer).toContain("limite"); expect(generateContent).toHaveBeenCalledTimes(8);
  });
  it("handles empty responses and missing configuration", async () => {
    generateContent.mockResolvedValue({ text: "" });
    expect(await Gemini.create([]).ask("produtos", "maria", "branch-1", "company-1")).toContain("Não foi possível");
    vi.stubEnv("IA_KEY", "");
    await expect(Gemini.create([]).ask("produtos", "maria", "branch-1", "company-1")).rejects.toThrow("IA_KEY");
  });
});

describe("Read-only tool registry", () => {
  it("exposes only scoped reads, validates arguments and injects identity", async () => {
    const execute = vi.fn().mockResolvedValue({ products: [] });
    const usecases = new Proxy({}, { get: () => ({ execute }) });
    const tools = makeGeminiTools(usecases as never);
    expect(tools).toHaveLength(15);
    expect(tools.every(tool => /^(find|list)/.test(tool.declaration.name!))).toBe(true);
    const tool = tools.find(tool => tool.declaration.name === "listProductUsecase")!;
    for (const args of [{ companyForeignId: "other" }, { branchForeignId: "other" }, { username: "admin" }, { auth: {} }, { size: 101 }, { page: "1" }]) {
      await expect(tool.execute(args, context)).rejects.toThrow();
    }
    expect(execute).not.toHaveBeenCalled();
    await tool.execute({ search: "papel", limit: 10 }, context);
    expect(execute).toHaveBeenCalledWith({ ...context, page: 1, size: 10, limit: 10, search: "papel" }, "maria");
    const detail = tools.find(tool => tool.declaration.name === "findOrderByIdUsecase")!;
    await expect(detail.execute({}, context)).rejects.toThrow();
    await detail.execute({ id: "order-1" }, context);
    expect(execute).toHaveBeenLastCalledWith({ ...context, id: "order-1" }, "maria");
  });
});

describe("POST /prompt", () => {
  it("uses authentication tokens, ignores forged scope fields and requires authentication", async () => {
    vi.stubEnv("API_KEY", "test-api-secret");
    const api = ApiFastify.create();
    const setup = promptSetup();
    api.addRoutes([PromptRoute.create(setup.usecase)], "AUTHENTICATED");
    const app = (api as unknown as { app: ReturnType<typeof Fastify> }).app;
    try {
      await app.ready();
      expect((await app.inject({ method: "POST", url: "/prompt", payload: { prompt: "produtos" } })).statusCode).toBe(401);
      const headers = { cookie: `token=${app.jwt.sign({ username: "maria" })}`, company: app.jwt.sign({ id: "branch-1", company: "company-1" }) };
      const response = await app.inject({ method: "POST", url: "/prompt", headers, payload: { prompt: "produtos", branchForeignId: "other", auth: { username: "admin", branchId: "other" } } });
      expect(response.statusCode).toBe(200); expect(response.json()).toEqual({ answer: "Resposta do ERP" });
      expect(setup.ask).toHaveBeenCalledWith("produtos", "maria", "branch-1", "company-1");
      setup.canAccessModule.mockResolvedValue(false);
      expect((await app.inject({ method: "POST", url: "/prompt", headers, payload: { prompt: "produtos" } })).statusCode).toBe(403);
    } finally { await app.close(); }
  });
});
