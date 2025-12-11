"use server"

import { revalidatePath } from "next/cache"
import { ticketsPath } from "@/paths"
import { TicketStatus } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

export const updateTicketStatus = async (id: string, status: TicketStatus) => {
  try {
    await prisma.ticket.update({
      where: {
        id,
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
