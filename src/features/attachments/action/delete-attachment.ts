"use server"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import { inngest } from "@/lib/inngest"
import { prisma } from "@/lib/prisma"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { attachmentData } from "../data"
import { attachmentSubjectDTO } from "../dto"

export const deleteAttachment = async (id: string) => {
  const { user } = await getAuthOrRedirect()

  try {
    const attachment = await attachmentData.getAttachment(id)

    let subject
    switch (attachment?.entity) {
      case "TICKET":
        subject = attachmentSubjectDTO.fromTicket(attachment.ticket)
        break
      case "COMMENT":
        subject = attachmentSubjectDTO.fromComment(attachment.comment)
        break
    }

    if (!subject || !attachment) {
      return toActionState("ERROR", "Subject not found")
    }
    if (!isOwner(user, subject)) {
      return toActionState("ERROR", "Not the owner of this this")
    }

    await prisma.attachment.delete({
      where: {
        id,
      },
    })

    await inngest.send({
      name: "app/attachment.deleted",
      data: {
        organizationId: subject.organizationId,
        entityId: subject.entityId,
        entity: attachment.entity,
        fileName: attachment.name,
        attachmentId: id,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  return toActionState("SUCCESS", "Attachment(s) deleted")
}
