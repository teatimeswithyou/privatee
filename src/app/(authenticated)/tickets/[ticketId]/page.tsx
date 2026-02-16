import { notFound } from "next/navigation"

import { Attachments } from "@/features/attachments/components/attachments"
import { Comments } from "@/features/comment/components/comments/comments"
import { getComments } from "@/features/comment/queries/get-comments"
import { ReferencedTickets } from "@/features/ticket/components/referenced-tickets"
import { TicketItem } from "@/features/ticket/components/ticket-item"
import { getTicket } from "@/features/ticket/queries/get-ticket"
import { homePath } from "@/paths"
import { Separator } from "@/components/ui/separator"
import { BreadCrumbs } from "@/components/breadcrumbs"

type TicketPageProps = {
  params: Promise<{
    ticketId: string
  }>
}

const TicketPage = async ({ params }: TicketPageProps) => {
  const { ticketId } = await params
  const ticketPromise = getTicket(ticketId)
  const commentsPromise = getComments(ticketId)

  const [ticket, paginatedComments] = await Promise.all([
    ticketPromise,
    commentsPromise,
  ])

  if (!ticket) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <BreadCrumbs
        breadcrumbs={[
          { title: "Tickets", href: homePath() },
          { title: ticket.title },
        ]}
      />
      <Separator />
      <div className="flex animate-fade-in-from-top justify-center">
        <TicketItem
          ticket={ticket}
          isDetail
          attachments={
            <Attachments
              entityId={ticket.id}
              entity="TICKET"
              isOwner={ticket.isOwner}
            />
          }
          referencedTickets={<ReferencedTickets ticketId={ticket.id} />}
          comments={
            <Comments
              ticketId={ticket.id}
              paginatedComments={paginatedComments}
            />
          }
        />
      </div>
    </div>
  )
}

export default TicketPage
