"use server"

import { redirect } from "next/navigation"
import { ticketsPath } from "@/paths"
import z from "zod"

import {
  ActionState,
  fromErrorToActionState,
} from "@/components/form/utils/to-action-state"

const signInSchema = z.object({
  email: z.email().min(1, { error: "Is required" }).max(191),
  password: z.string().min(6).max(191),
})

export const signIn = async (_actionState: ActionState, formData: FormData) => {
  try {
    const { email, password } = signInSchema.parse(Object.fromEntries(formData))

    // TODO: store in db
  } catch (error) {
    console.log("e")
    return fromErrorToActionState(error, formData)
  }

  redirect(ticketsPath())
}
