import { Prisma } from "@prisma/client"

export type TicketWithMetadata = Prisma.TicketGetPayload<{
  include: {
    user: {
      select: {
        id: true
        username: true
      }
    }
  }
}> & { isOwner: boolean; permissions: { canDeleteTicket: boolean } }
