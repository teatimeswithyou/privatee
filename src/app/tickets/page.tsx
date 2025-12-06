import { Suspense } from "react"
import { TicketsList } from "@/features/ticket/components/ticket-list"

import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"

const TicketsPage = () => {
  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading title="Tickets" description="All your tickets at one place" />
      <Suspense fallback={<Spinner />}>
        <TicketsList />
      </Suspense>
    </div>
  )
}

export default TicketsPage
