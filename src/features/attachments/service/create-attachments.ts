import { PutObjectCommand } from "@aws-sdk/client-s3"
import { AttachmentEntity } from "@prisma/client"

import { s3 } from "@/utils/s3"

import { attachmentData } from "../data"
import { attachmentSubjectDTO } from "../dto"
import { generateS3Key } from "../utils/generateS3Key"

type CreateAttachmentsArgs = {
  subject: attachmentSubjectDTO.Type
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
  const attachments = []
  try {
    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer())

      const attachment = await attachmentData.createAttachment({
        name: file.name,
        entity,
        entityId,
      })

      attachments.push(attachment)

      await s3.send(
        new PutObjectCommand({
          Bucket: process.env.AWS_BUCKET_NAME,
          Key: generateS3Key({
            organizationId: subject.organizationId,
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
