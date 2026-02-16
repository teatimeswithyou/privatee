"use server"

import { revalidatePath } from "next/cache"
import { AttachmentEntity } from "@prisma/client"
import z from "zod"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { filesSchema } from "../schema/files"
import { attachmentService } from "../service/"
import { isComment, isTicket } from "../types"

const createAttachmentsSchema = z.object({
  files: filesSchema.refine((files) => files.length !== 0, "File is Required"),
})

type CreateAttachmentsArgs = { entity: AttachmentEntity; entityId: string }

export const createAttachments = async (
  { entity, entityId }: CreateAttachmentsArgs,
  _actionState: ActionState,
  formData: FormData
) => {
  const { user } = await getAuthOrRedirect()

  const subject = await attachmentService.getAttachmentSubject(entityId, entity)

  if (!subject) {
    return toActionState("ERROR", "Subject not found")
  }

  if (!isOwner(user, subject)) {
    return toActionState("ERROR", "Not the owner of this ticket")
  }

  try {
    const { files } = createAttachmentsSchema.parse({
      files: formData.getAll("files"),
    })

    await attachmentService.createAttachments({
      subject,
      entity,
      entityId,
      files,
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  switch (entity) {
    case "TICKET":
      if (isTicket(subject)) {
        revalidatePath(subject.id)
      }
      break
    case "COMMENT":
      if (isComment(subject)) {
        revalidatePath(subject.ticket.id)
      }
      break
  }

  return toActionState("SUCCESS", "Attachment(s) uploaded")
}
