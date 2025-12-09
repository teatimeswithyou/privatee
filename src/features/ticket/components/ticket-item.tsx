"use client"

import Link from "next/link"
import { ticketPath } from "@/paths"
import { Ticket } from "@prisma/client"
import clsx from "clsx"
import { LucideExternalLink, LucideTrash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import { deleteTicket } from "../actions/delete-ticket"
import { TICKET_ICONS } from "../constants"

type TicketItemProps = {
  ticket: Ticket
  isDetail?: boolean
}

export const TicketItem = ({ ticket, isDetail }: TicketItemProps) => {
  const detailButton = (
    <Button variant="outline" asChild size="icon">
      <Link href={ticketPath(ticket.id)} className="text-sm">
        <LucideExternalLink className="h-4 w-4" />
      </Link>
    </Button>
  )

  const handleDeleteTicket = async () => {
    await deleteTicket(ticket.id)
  }

  const deleteButton = (
    <Button variant="outline" size="icon" onClick={handleDeleteTicket}>
      <LucideTrash className="h-4 w-4" />
    </Button>
  )

  return (
    <div
      className={clsx("flex w-full gap-x-1", {
        "max-w-[420px]": !isDetail,
        "max-w-[580px]": isDetail,
      })}
    >
      <Card className="h-300 w-full">
        <CardHeader>
          <CardTitle className="flex gap-x-2">
            <span>{TICKET_ICONS[ticket.status]}</span>
            <span className="truncate">{ticket.title}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <span className={clsx({ "line-clamp-3": !isDetail })}>
            {ticket.content}
          </span>
        </CardContent>
      </Card>
      <div className="flex flex-col gap-y-2">
        {isDetail ? deleteButton : detailButton}
      </div>
    </div>
  )
}
