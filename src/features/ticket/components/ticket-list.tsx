import { getTickets } from "../queries/get-tickets"
import { TicketItem } from "./ticket-item"

type TicketsListProps = {
  userId?: string
}

export const TicketsList = async ({ userId }: TicketsListProps) => {
  const tickets = await getTickets(userId)

  return (
    <div className="flex flex-1 animate-fade-in-from-top flex-col items-center gap-y-4">
      {tickets.map((ticket) => (
        <TicketItem key={ticket.id} ticket={ticket} />
      ))}
    </div>
  )
}
