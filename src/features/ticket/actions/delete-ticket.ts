"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { setCookieByKey } from "@/actions/cookies"
import { ticketsPath } from "@/paths"

import { prisma } from "@/lib/prisma"
import { fromErrorToActionState } from "@/components/form/utils/to-action-state"

export const deleteTicket = async (id: string) => {
  try {
    await prisma.ticket.delete({
      where: {
        id,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(ticketsPath())
  await setCookieByKey("toast", "Ticket Deleted")
  redirect(ticketsPath())
}
