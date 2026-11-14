import {
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerDefault,
  RouteGenericInterface,
  RouteHandlerMethod,
} from "fastify";
import { FastifySchema } from "fastify/types/schema";

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export type RequestAuth = {
  username: string;
  branchId: string;
  companyId: string;
};

export const HttpMethod = {
  GET: "get" as HttpMethod,
  POST: "post" as HttpMethod,
  PUT: "put" as HttpMethod,
  DELETE: "delete" as HttpMethod,
} as const;

export type TypedRouteHandler<TRoute extends RouteGenericInterface> =
  RouteHandlerMethod<
    RawServerDefault,
    RawRequestDefaultExpression<RawServerDefault>,
    RawReplyDefaultExpression<RawServerDefault>,
    TRoute
  >;

export interface Route<
  TRoute extends RouteGenericInterface = RouteGenericInterface,
> {
  // Routes with different request DTOs share the same registration boundary.
  getHandler(): {
    handler(
      ...args: Parameters<TypedRouteHandler<TRoute>>
    ): ReturnType<TypedRouteHandler<TRoute>>;
  }["handler"];
  getPath(): string;
  getMethod(): HttpMethod;
  getDocs(): FastifySchema;
}
