import { Prisma } from "@prisma/client"

export type CommentWithMetaData = Prisma.CommentGetPayload<{
  include: {
    user: {
      select: {
        username: true
      }
    }
    attachments: true
  }
}> & { isOwner: boolean }
