import { prisma } from "@/lib/prisma"
import { generateRandomToken, hashToken } from "@/utils/crypto"
import { getBaseUrl } from "@/utils/url"
import { emailInvitationPath } from "@/paths"

type GenerateInvitationLink = {
  invitedByUserId: string
  organizationId: string
  email: string
}

export const generateInvitationLink = async ({
  invitedByUserId,
  organizationId,
  email,
}: GenerateInvitationLink) => {
  await prisma.invitation.deleteMany({
    where: {
      email,
      organizationId,
    },
  })

  const tokenId = generateRandomToken()
  const pageUrl = getBaseUrl() + emailInvitationPath()

  const tokenHash = hashToken(tokenId)

  await prisma.invitation.create({
    data: {
      tokenHash,
      invitedByUserId,
      organizationId,
      email,
    },
  })

  const emailInvitationLink = pageUrl + `/${tokenId}`

  return emailInvitationLink
}
