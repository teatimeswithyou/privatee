"use server"

import { revalidatePath } from "next/cache"
import { PutObjectCommand } from "@aws-sdk/client-s3"
import z from "zod"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import { prisma } from "@/lib/prisma"
import { s3 } from "@/utils/s3"
import { ticketPath } from "@/paths"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { ACCEPTED, MAX_SIZE } from "../constants"
import { generateS3Key } from "../utils/generateS3Key"
import { sizeInMB } from "../utils/size"

const createAttachmentsSchema = z.object({
  files: z
    .custom<FileList>()
    .transform((files) => Array.from(files))
    .transform((files) => files.filter((file) => file.size > 0))
    .refine(
      (files) => files.every((file) => sizeInMB(file.size) <= MAX_SIZE),
      `The maximum file size is ${MAX_SIZE}MB`
    )
    .refine(
      (files) => files.every((file) => ACCEPTED.includes(file.type)),
      "File type is not supported"
    )
    .refine((files) => files.length !== 0, "File is Required"),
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
      const buffer = Buffer.from(await file.arrayBuffer())

      const attachment = await prisma.attachment.create({
        data: {
          name: file.name,
          ticketId,
        },
      })

      await s3.send(
        new PutObjectCommand({
          Bucket: process.env.AWS_BUCKET_NAME,
          Key: generateS3Key({
            organizationId: ticket.organizationId,
            ticketId,
            attachmentId: attachment.id,
            fileName: file.name,
          }),
          Body: buffer,
          ContentType: file.type,
        })
      )
    }
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(ticketPath(ticketId))

  return toActionState("SUCCESS", "Attachment(s) uploaded")
}
