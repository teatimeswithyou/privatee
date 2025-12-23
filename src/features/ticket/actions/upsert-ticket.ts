"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { ticketsPath } from "@/paths"
import { z } from "zod"

import { setCookieByKey } from "@/actions/cookies"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import { prisma } from "@/lib/prisma"
import { toCent } from "@/utils/currency"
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
  const { user } = await getAuthOrRedirect()

  try {
    if (!id) {
      const ticket = await prisma.ticket.findUnique({
        where: { id },
      })

      if (!ticket || !isOwner(user, ticket)) {
        return toActionState("ERROR", "Not authorized")
      }
    }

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
