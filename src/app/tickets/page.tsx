import { Suspense } from "react"
import { TicketsList } from "@/features/ticket/components/ticket-list"
import { ErrorBoundary } from "react-error-boundary"

import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"

export const revalidate = 30

const TicketsPage = () => {
  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading title="Tickets" description="All your tickets at one place" />
      <ErrorBoundary fallback={<Placeholder label="Something went wrong!" />}>
        <Suspense fallback={<Spinner />}>
          <TicketsList />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default TicketsPage
