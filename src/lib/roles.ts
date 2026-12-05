import { MANAGE_ACCOUNTS_ROLES, PUBLISH_ROLES } from "@/lib/constants";

export function canPublish(roles: string[]): boolean {
  return roles.some((role) => PUBLISH_ROLES.has(role));
}

export function canManageAccounts(roles: string[]): boolean {
  return roles.some((role) => MANAGE_ACCOUNTS_ROLES.has(role));
}
