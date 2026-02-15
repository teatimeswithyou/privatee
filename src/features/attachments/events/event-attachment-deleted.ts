import { DeleteObjectCommand } from "@aws-sdk/client-s3"
import { AttachmentEntity } from "@prisma/client"

import { inngest } from "@/lib/inngest"
import { s3 } from "@/utils/s3"

import { generateS3Key } from "../utils/generateS3Key"

export type AttachmentDeleteEventArgs = {
  data: {
    organizationId: string
    entity: AttachmentEntity
    entityId: string
    fileName: string
    attachmentId: string
  }
}

export const attachmentDeleteEvent = inngest.createFunction(
  { id: "attachment-deleted" },
  { event: "app/attachment.deleted" },
  async ({ event }) => {
    const { organizationId, entity, entityId, fileName, attachmentId } =
      event.data

    try {
      await s3.send(
        new DeleteObjectCommand({
          Bucket: process.env.AWS_BUCKET_NAME,
          Key: generateS3Key({
            organizationId,
            entityId,
            entity,
            fileName,
            attachmentId,
          }),
        })
      )
    } catch {
      return { event, body: false }
    }

    return { event, body: true }
  }
)
