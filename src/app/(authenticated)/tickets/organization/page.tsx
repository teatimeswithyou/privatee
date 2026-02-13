import { Suspense } from "react"
import { SearchParams } from "nuqs/server"
import { ErrorBoundary } from "react-error-boundary"

import { TicketsList } from "@/features/ticket/components/ticket-list"
import { TicketUpsertForm } from "@/features/ticket/components/ticket-upsert-form"
import { searchParamsCache } from "@/features/ticket/search-params"
import { CardCompact } from "@/components/card-compact"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"

type TicketsByOrganizationPageParams = {
  searchParams: Promise<SearchParams>
}
const TicketsPage = async ({
  searchParams,
}: TicketsByOrganizationPageParams) => {
  const params = await searchParams

  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading
        title="Our tickets"
        description="All your tickets related to my organization"
      />

      <CardCompact
        title="Create ticket"
        description="A new ticket will be created"
        content={<TicketUpsertForm />}
        className="w-full max-w-[420px] self-center"
      />

      <ErrorBoundary fallback={<Placeholder label="Something went wrong!" />}>
        <Suspense fallback={<Spinner />}>
          <TicketsList
            searchParams={searchParamsCache.parse(params)}
            byOrganization
          />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default TicketsPage
