"use server"

import { getAuth } from "@/features/auth/queries/get-auth"
import { isOwner } from "@/features/auth/utils/is-owner"
import { prisma } from "@/lib/prisma"

export const getComments = async (ticketId: string, cursor?: string) => {
  const { user } = await getAuth()

  // const skip = offset ?? 0
  const take = 2

  const where = {
    ticketId,
    id: {
      lt: cursor,
    },
  }

  const [commentsTrn, count] = await prisma.$transaction([
    prisma.comment.findMany({
      where,
      take: take + 1,
      include: {
        user: {
          select: {
            username: true,
          },
        },
      },
      orderBy: [
        {
          createdAt: "desc",
        },
        { id: "desc" },
      ],
    }),

    prisma.comment.count({
      where,
    }),
  ])

  const hasNextPage = commentsTrn.length > take
  const comments = hasNextPage ? commentsTrn.slice(0, -1) : commentsTrn

  return {
    list: comments.map((comment) => ({
      ...comment,
      isOwner: isOwner(user, comment),
    })),
    metadata: {
      count,
      hasNextPage,
      cursor: comments.at(-1)?.id,
    },
  }
}
