"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { setCookieByKey } from "@/actions/cookies"
import { getAuth } from "@/features/auth/queries/get-auth"
import { signInPath, ticketsPath } from "@/paths"
import { toCent } from "@/utils/currency"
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
  deadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Is required"),
  bounty: z.coerce.number().positive(),
})

export const upsertTicket = async (
  id: string | undefined,
  _actionState: ActionState,
  formData: FormData
) => {
  const { user } = await getAuth()
  if (!user) {
    redirect(signInPath())
  }
  try {
    const data = updateTicketSchema.parse({
      title: formData.get("title"),
      content: formData.get("content"),
      deadline: formData.get("deadline"),
      bounty: formData.get("bounty"),
    })

    // updating a ticket reassigns a new user id. Could be a bug when user updates not his ticket,
    //  it is changing owner.
    // TODO: fix this

    const dbData = {
      ...data,
      bounty: toCent(data.bounty),
      userId: user.id,
    }

    await prisma.ticket.upsert({
      where: {
        id: id || "",
      },
      update: dbData,
      create: dbData,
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
