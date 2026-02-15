"use server"

import { revalidatePath } from "next/cache"
import z from "zod"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import { prisma } from "@/lib/prisma"
import { ticketPath } from "@/paths"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

const createAttachmentsSchema = z.object({
  files: z.custom<FileList>().transform((files) => Array.from(files)),
})

export const createAttachments = async (
  ticketId: string,
  _actionState: ActionState,
  formData: FormData
) => {
  const { user } = await getAuthOrRedirect()

  const ticket = await prisma.ticket.findUnique({
    where: {
      id: ticketId,
    },
  })

  if (!ticket) {
    return toActionState("ERROR", "Ticket not found")
  }

  if (!isOwner(user, ticket)) {
    return toActionState("ERROR", "Not the owner of this ticket")
  }

  try {
    const { files } = createAttachmentsSchema.parse({
      files: formData.getAll("files"),
    })

    for (const file of files) {
      const buffer = await Buffer.from(await file.arrayBuffer())

      // TODO: send to s3
      // TODO: Create database reference to s3 file
    }
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(ticketPath(ticketId))

  return toActionState("SUCCESS", "Attachment(s) uploaded")
}
