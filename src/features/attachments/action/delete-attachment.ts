"use server"

import { revalidatePath } from "next/cache"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import { inngest } from "@/lib/inngest"
import { prisma } from "@/lib/prisma"
import { ticketPath } from "@/paths"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

export const deleteAttachment = async (id: string) => {
  const { user } = await getAuthOrRedirect()

  try {
    const attachment = await prisma.attachment.findUniqueOrThrow({
      where: {
        id,
      },
      include: {
        ticket: true,
      },
    })

    if (!isOwner(user, attachment.ticket)) {
      return toActionState("ERROR", "Not the owner of this this")
    }

    await prisma.attachment.delete({
      where: {
        id,
      },
    })

    revalidatePath(ticketPath(attachment.ticketId))

    await inngest.send({
      name: "app/attachment.deleted",
      data: {
        organizationId: attachment.ticket.organizationId,
        ticketId: attachment.ticketId,
        fileName: attachment.name,
        attachmentId: id,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  return toActionState("SUCCESS", "Attachment(s) uploaded")
}
