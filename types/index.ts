export type OrgRole = "owner" | "admin" | "moderator" | "scanner" | "member" | "guest"

export type TicketTypeKind = "online" | "spot" | "age_locked"

export type OrgWithMembers = {
  id: string
  name: string
  slug: string
  members: OrgMember[]
}

export type OrgMember = {
  userId: string
  role: OrgRole
  user: {
    id: string
    name: string
    email: string
    avatarUrl: string | null
  }
}

export type EventWithTicketTypes = {
  id: string
  title: string
  description: string | null
  startsAt: Date
  endsAt: Date | null
  location: string | null
  capacity: number | null
  ticketTypes: TicketType[]
}

export type TicketType = {
  id: string
  kind: TicketTypeKind
  name: string
  price: number
  capacity: number | null
  minAge: number | null
}
