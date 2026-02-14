import { inngest } from "@/lib/inngest"
import { prisma } from "@/lib/prisma"

import { sendEmailInvitation } from "../email/send-email-invitation"
import { generateInvitationLink } from "../utils/generate-invitation-link"

export type InvitationCreateEventArgs = {
  data: {
    userId: string
    organizationId: string
    email: string
  }
}

export const invitationCreateEvent = inngest.createFunction(
  { id: "email-invitation" },
  { event: "app/invitation.created" },
  async ({ event }) => {
    const { userId, organizationId, email } = event.data

    const user = await prisma.user.findUniqueOrThrow({
      where: { id: userId },
    })

    const organization = await prisma.organization.findUniqueOrThrow({
      where: { id: organizationId },
    })

    const emailInvitationLink = await generateInvitationLink({
      invitedByUserId: userId,
      organizationId,
      email,
    })

    const result = await sendEmailInvitation({
      username: user.username,
      organizationName: organization.name,
      email,
      emailInvitationLink,
    })

    if (result.error) {
      throw new Error(`${result.error.name}: ${result.error.message}`)
    }

    return { event, body: result }
  }
)
