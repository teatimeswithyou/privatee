import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"

import { TicketsList } from "@/features/ticket/components/ticket-list"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"

const HomePage = () => (
  <div className="flex flex-1 flex-col gap-y-8">
    <Heading
      title="All tickets"
      description="Tickets by everyone at one place"
    />

    <ErrorBoundary fallback={<Placeholder label="Something went wrong!" />}>
      <Suspense fallback={<Spinner />}>
        <TicketsList />
      </Suspense>
    </ErrorBoundary>
  </div>
)

export default HomePage
