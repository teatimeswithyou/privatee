"use server"

import z from "zod"

import { prisma } from "@/lib/prisma"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

const passwordForgotSchema = z.object({
  email: z.email().min(1, { error: "Is required" }).max(191),
})

export const passwordForgot = async (_actionState: ActionState, formData: FormData) => {
  try {
    const { email } = passwordForgotSchema.parse(Object.fromEntries(formData))
    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return toActionState("ERROR", "Incorrect email", formData)
    }
  // TODO: send email
  } catch (error) {
    return fromErrorToActionState(error, formData)
  }

  return toActionState('SUCCESS', 'Check your email for a reset link')
}
