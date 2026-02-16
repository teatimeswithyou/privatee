"use server"

import { revalidatePath } from "next/cache"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import { ticketService } from "@/features/ticket/service"
import { prisma } from "@/lib/prisma"
import { ticketPath } from "@/paths"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

export const deleteComment = async (id: string) => {
  const { user } = await getAuthOrRedirect()

  const comment = await prisma.comment.findUnique({
    where: {
      id,
    },
  })

  if (!comment) {
    return toActionState("ERROR", "Comment not found")
  }

  if (!isOwner(user, comment)) {
    return toActionState("ERROR", "Not authorized")
  }

  try {
    await prisma.comment.delete({
      where: {
        id,
      },
    })
    await ticketService.disconnectReferencedTicketsViaComment(comment)
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(ticketPath(comment.ticketId))

  return toActionState("SUCCESS", "Comment deleted")
}
