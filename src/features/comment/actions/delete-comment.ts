'use server'

import { setCookieByKey } from "@/actions/cookies"
import { fromErrorToActionState, toActionState } from "@/components/form/utils/to-action-state"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import { prisma } from "@/lib/prisma"
import { ticketPath } from "@/paths"
import { revalidatePath } from "next/cache"

export const deleteComment = async (id: string) => {
  const { user } = await getAuthOrRedirect()

  const comment = await prisma.comment.findUnique({
    where: {
      id
    }
  })

  if (!comment) {
    return toActionState('ERROR', 'Comment not found')
  }

  if (!isOwner(user, comment)) {
    return toActionState('ERROR', 'Not authorized')
  }

  try {
    await prisma.comment.delete({
      where: {
        id
      }
    })
  } catch (error) {
    fromErrorToActionState(error)
  }

  revalidatePath(ticketPath(comment.ticketId))


  await setCookieByKey("toast", "Comment Deleted")

  // won't work because component unmount when comment deleted
  return toActionState('SUCCESS', 'Comment deleted')
}
