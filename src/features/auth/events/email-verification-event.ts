import { inngest } from "@/lib/inngest"
import { prisma } from "@/lib/prisma"

import { sendEmailVerification } from "../email/send-email-verification"
import { generateVerificationCode } from "../utils/generate-email-verification-code"

export type EmailVerificationEventArgs = {
  data: {
    userId: string
  }
}

export const emailVerificationEvent = inngest.createFunction(
  { id: "email-verification" },
  { event: "app/auth.email-verification" },
  async ({ event }) => {
    const { userId } = event.data

    const user = await prisma.user.findUniqueOrThrow({
      where: { id: userId },
    })

    const verificationCode = await generateVerificationCode(user.id, user.email)

    const result = await sendEmailVerification(
      user.username,
      user.email,
      verificationCode
    )

    if (result.error) {
      throw new Error(`${result.error.name}: ${result.error.message}`)
    }

    return { event, body: result }
  }
)
