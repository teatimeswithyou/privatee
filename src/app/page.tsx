import { Suspense } from "react"
import { SearchParams } from "nuqs/server"
import { ErrorBoundary } from "react-error-boundary"

import { TicketsList } from "@/features/ticket/components/ticket-list"
import { searchParamsCache } from "@/features/ticket/search-params"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"

type HomePageParams = {
  searchParams: Promise<SearchParams>
}

const HomePage = async ({ searchParams }: HomePageParams) => {
  const params = await searchParams

  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading
        title="All tickets"
        description="Tickets by everyone at one place"
      />

      <ErrorBoundary fallback={<Placeholder label="Something went wrong!" />}>
        <Suspense fallback={<Spinner />}>
          <TicketsList searchParams={searchParamsCache.parse(params)} />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default HomePage
