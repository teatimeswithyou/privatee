import Link from "next/link"
import { initialTickets } from "@/data"
import { TicketItem } from "@/features/ticket/components/ticket-item"
import { ticketsPath } from "@/paths"

import { Button } from "@/components/ui/button"
import { Placeholder } from "@/components/placeholder"

type TicketPageProps = {
  params: {
    ticketId: string
  }
}

const TicketPage = async ({ params }: TicketPageProps) => {
  const { ticketId } = await params
  const ticket = initialTickets.find((ticket) => ticket.id === ticketId)
  if (!ticket) {
    return (
      <Placeholder
        label="Ticket not found"
        button={
          <Button asChild variant="outline">
            <Link href={ticketsPath()}>Back to tickets</Link>
          </Button>
        }
      />
    )
  }

  return (
    <div className="animate-fade-in-from-top flex justify-center">
      <TicketItem ticket={ticket} isDetail />
    </div>
  )
}

export default TicketPage
