import { DeleteObjectCommand } from "@aws-sdk/client-s3"

import { inngest } from "@/lib/inngest"
import { s3 } from "@/utils/s3"

import { generateS3Key } from "../utils/generateS3Key"

export type AttachmentDeleteEventArgs = {
  data: {
    organizationId: string
    ticketId: string
    fileName: string
    attachmentId: string
  }
}

export const attachmentDeleteEvent = inngest.createFunction(
  { id: "attachment-deleted" },
  { event: "app/attachment.deleted" },
  async ({ event }) => {
    const { organizationId, ticketId, fileName, attachmentId } = event.data

    try {
      await s3.send(
        new DeleteObjectCommand({
          Bucket: process.env.AWS_BUCKET_NAME,
          Key: generateS3Key({
            organizationId,
            ticketId,
            fileName,
            attachmentId,
          }),
        })
      )
    } catch (error) {
      return { event, body: false }
    }

    return { event, body: true }
  }
)
