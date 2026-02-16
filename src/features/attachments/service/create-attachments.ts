import { PutObjectCommand } from "@aws-sdk/client-s3"
import { AttachmentEntity } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import { s3 } from "@/utils/s3"

import { AttachmentSubject } from "../types"
import { getOrganizationIdByAttachment } from "../utils/attachment-helper"
import { generateS3Key } from "../utils/generateS3Key"

type CreateAttachmentsArgs = {
  subject: AttachmentSubject
  entity: AttachmentEntity
  entityId: string
  files: File[]
}

export const createAttachments = async ({
  subject,
  entity,
  entityId,
  files,
}: CreateAttachmentsArgs) => {
  let attachments = []
  try {
    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer())

      const attachment = await prisma.attachment.create({
        data: {
          name: file.name,
          entity,
          ...(entity === "TICKET" ? { ticketId: entityId } : {}),
          ...(entity === "COMMENT" ? { commentId: entityId } : {}),
        },
      })

      attachments.push(attachment)

      const organizationId = getOrganizationIdByAttachment(entity, subject)

      await s3.send(
        new PutObjectCommand({
          Bucket: process.env.AWS_BUCKET_NAME,
          Key: generateS3Key({
            organizationId,
            entityId,
            entity,
            attachmentId: attachment.id,
            fileName: file.name,
          }),
          Body: buffer,
          ContentType: file.type,
        })
      )
    }
  } catch (error) {
    throw error
  }

  return attachments
}
