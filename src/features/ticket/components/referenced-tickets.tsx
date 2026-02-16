import Link from "next/link"
import { LucideArrowUpRightFromSquare } from "lucide-react"

import { ticketPath } from "@/paths"
import { CardCompact } from "@/components/card-compact"

import { getReferencedTickets } from "../queries/get-referenced-tickets"

type ReferencedTicketsProps = {
  ticketId: string
}

export const ReferencedTickets = async ({
  ticketId,
}: ReferencedTicketsProps) => {
  const referencedTickets = await getReferencedTickets(ticketId)

  if (!referencedTickets.length) {
    return null
  }

  return (
    <CardCompact
      title="Referenced Tickets"
      description="Tickets that have been referenced in comments"
      content={
        <div className="mx-2 mb-4">
          {referencedTickets.map((ticket) => (
            <div key={ticket.id}>
              <Link
                className="flex items-center gap-x-2 text-sm"
                href={ticketPath(ticket.id)}
              >
                <LucideArrowUpRightFromSquare className="h-4 w-4" />
                {ticket.title}
              </Link>
            </div>
          ))}
        </div>
      }
    />
  )
}
