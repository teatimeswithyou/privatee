import Link from "next/link"
import { initialTickets } from "@/data"
import { ticketsPath } from "@/paths"

import { Button } from "@/components/ui/button"
import { Placeholder } from "@/components/placeholder"

type TicketPageProps = {
  params: {
    ticketId: string
  }
}

const TicketPage = ({ params }: TicketPageProps) => {
  const ticket = initialTickets.find((ticket) => ticket.id === params.ticketId)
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
    <div>
      <h2 className="text-lg">{ticket.title}</h2>
      <p className="text-sm">{ticket.content}</p>
    </div>
  )
}

export default TicketPage
