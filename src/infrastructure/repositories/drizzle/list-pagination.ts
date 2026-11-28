import { ListQuery, validateListQuery } from "@/domain/list-query";

export function listPagination(filters: ListQuery) {
  validateListQuery(filters);
  const limit = filters.size ?? filters.limit ?? 20;
  return { limit, offset: ((filters.page ?? 1) - 1) * limit };
}

export function searchPattern(search: string) {
  return `%${search.replace(/[\\%_]/g, "\\$&")}%`;
}
