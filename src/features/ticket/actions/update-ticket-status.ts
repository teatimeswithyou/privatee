"use server"

import { revalidatePath } from "next/cache"
import { TicketStatus } from "@prisma/client"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { isOwner } from "@/features/auth/utils/is-owner"
import { prisma } from "@/lib/prisma"
import { ticketsPath } from "@/paths"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

export const updateTicketStatus = async (id: string, status: TicketStatus) => {
  const { user } = await getAuthOrRedirect()

  try {
    const ticket = await prisma.ticket.findUnique({
      where: { id },
    })

    if (!ticket || !isOwner(user, ticket)) {
      return toActionState("ERROR", "Not authorized")
    }

    await prisma.ticket.update({
      where: {
        id,
        // userId: user.id,
      },
      data: {
        status,
      },
    })
    revalidatePath(ticketsPath())
  } catch (e) {
    return fromErrorToActionState(e)
  }

  return toActionState("SUCCESS", "Status updated")
}
