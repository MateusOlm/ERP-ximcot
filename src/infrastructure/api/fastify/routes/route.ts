import {
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerDefault,
  RouteGenericInterface,
  RouteHandlerMethod,
} from "fastify";
import { FastifySchema } from "fastify/types/schema";

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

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
  getHandler(): TypedRouteHandler<TRoute>;
  getPath(): string;
  getMethod(): HttpMethod;
  getDocs(): FastifySchema;
}
