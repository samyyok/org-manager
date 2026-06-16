import type { OrgRole } from "@/types"

const ROLE_HIERARCHY: Record<OrgRole, number> = {
  owner: 5,
  admin: 4,
  moderator: 3,
  scanner: 2,
  member: 1,
  guest: 0,
}

export function hasRole(userRole: OrgRole, requiredRole: OrgRole): boolean {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[requiredRole]
}

export function canManageMembers(role: OrgRole) {
  return hasRole(role, "admin")
}

export function canManageEvents(role: OrgRole) {
  return hasRole(role, "admin")
}

export function canScanTickets(role: OrgRole) {
  return hasRole(role, "scanner")
}

export function canViewDashboard(role: OrgRole) {
  return hasRole(role, "moderator")
}

export function canViewFinancials(role: OrgRole) {
  return hasRole(role, "admin")
}

export function isOwner(role: OrgRole) {
  return role === "owner"
}
