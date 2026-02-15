import { GetObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"

import { generateS3Key } from "@/features/attachments/utils/generateS3Key"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { prisma } from "@/lib/prisma"
import { s3 } from "@/utils/s3"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ attachmentId: string }> }
) {
  await getAuthOrRedirect()

  const { attachmentId } = await params

  const attachment = await prisma.attachment.findUniqueOrThrow({
    where: {
      id: attachmentId,
    },
    include: {
      ticket: true,
    },
  })

  const presignedUrl = await getSignedUrl(
    s3,
    new GetObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: generateS3Key({
        organizationId: attachment.ticket.organizationId,
        ticketId: attachment.ticketId,
        fileName: attachment.name,
        attachmentId: attachment.id,
      }),
    }),
    { expiresIn: 5 * 60 } // 5 minutes
  )

  const response = await fetch(presignedUrl)

  const headers = new Headers()
  headers.append(
    "content-disposition",
    `attachment; filename="${attachment.name}`
  )

  return new Response(response.body, { headers })
}
