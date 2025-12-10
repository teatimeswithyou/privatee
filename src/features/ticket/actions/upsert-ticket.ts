"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { setCookieByKey } from "@/actions/cookies"
import { ticketsPath } from "@/paths"
import { z } from "zod"

import { prisma } from "@/lib/prisma"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

const updateTicketSchema = z.object({
  title: z.string().min(1).max(191),
  content: z.string().min(1).max(1024),
})

export const upsertTicket = async (
  id: string | undefined,
  _actionState: ActionState,
  formData: FormData
) => {
  try {
    const data = updateTicketSchema.parse({
      title: formData.get("title"),
      content: formData.get("content"),
    })

    await prisma.ticket.upsert({
      where: {
        id: id || "",
      },
      update: data,
      create: data,
    })
  } catch (error) {
    return fromErrorToActionState(error, formData)
  }

  revalidatePath(ticketsPath())

  // updating existing ticket
  if (id) {
    await setCookieByKey("toast", "Ticket Updated")
    redirect(ticketsPath())
  }

  return toActionState("SUCCESS", "Ticket created")
}
