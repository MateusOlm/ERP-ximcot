import { PermissionGateway } from "@/domain/entities/access-module/permission/permission.gateway";

export const allowAllPermissionGateway = {
  canAccessModule: async () => true,
} as unknown as PermissionGateway;
