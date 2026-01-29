"use server"

import z from "zod"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { prisma } from "@/lib/prisma"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { generatePasswordResetLink } from "../generate-password-reset-link"
import { verifyPasswordHash } from "../utils/hash-and-verify"
import { sendEmailPasswordReset } from "../emails/send-email-password-reset"

const passwordChangeSchema = z.object({
  password: z.string().min(6).max(191),
})

export const passwordChange = async (
  _actionState: ActionState,
  formData: FormData
) => {
  const auth = await getAuthOrRedirect()
  try {
    const { password } = passwordChangeSchema.parse({
      password: formData.get("password"),
    })

    const user = await prisma.user.findUnique({
      where: { id: auth.user.id },
    })

    if (!user) {
      // we should never reach this return statement
      // but it's here just in case
      return toActionState("ERROR", "Invalid request", formData)
    }

    const validPassword = await verifyPasswordHash(user.passwordHash, password)

    if (!validPassword) {
      return toActionState("ERROR", "Incorrect password", formData)
    }

    const passwordResetLink = await generatePasswordResetLink(auth.user.id)

    await sendEmailPasswordReset(user.username, user.email, passwordResetLink)

    console.log("passwordResetLink: ", passwordResetLink)
  } catch (error) {
    return fromErrorToActionState(error, formData)
  }

  return toActionState("SUCCESS", "Check your email for a reset link")
}
