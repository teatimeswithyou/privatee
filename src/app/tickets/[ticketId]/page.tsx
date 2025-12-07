import { Suspense } from "react"
import Link from "next/link"
import { TicketItem } from "@/features/ticket/components/ticket-item"
import { getTicket } from "@/features/ticket/queries/get-ticket"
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
  const ticket = await getTicket(ticketId)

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
    <Suspense>
      <div className="flex animate-fade-in-from-top justify-center">
        <TicketItem ticket={ticket} isDetail />
      </div>
    </Suspense>
  )
}

export default TicketPage
