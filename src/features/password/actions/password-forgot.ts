"use server"

import z from "zod"

import { prisma } from "@/lib/prisma"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { generatePasswordResetLink } from "../generate-password-reset-link"
import { sendEmailPasswordReset } from "../emails/send-email-password-reset"

const passwordForgotSchema = z.object({
  email: z.email().min(1, { error: "Is required" }).max(191),
})

export const passwordForgot = async (
  _actionState: ActionState,
  formData: FormData
) => {
  try {
    const { email } = passwordForgotSchema.parse(Object.fromEntries(formData))
    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return toActionState("ERROR", "Incorrect email", formData)
    }

    const passwordResetLink = await generatePasswordResetLink(user.id)

    await sendEmailPasswordReset(user.username, user.email, passwordResetLink)
    console.log("passwordResetLink: ", passwordResetLink)
  } catch (error) {
    return fromErrorToActionState(error, formData)
  }

  return toActionState("SUCCESS", "Check your email for a reset link")
}
