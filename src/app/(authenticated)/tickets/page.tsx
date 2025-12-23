import { Suspense } from "react"
import { SearchParams } from "nuqs/server"
import { ErrorBoundary } from "react-error-boundary"

import { getAuth } from "@/features/auth/queries/get-auth"
import { TicketsList } from "@/features/ticket/components/ticket-list"
import { TicketUpsertForm } from "@/features/ticket/components/ticket-upsert-form"
import { searchParamsCache } from "@/features/ticket/search-params"
import { CardCompact } from "@/components/card-compact"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"

type TicketsPageParams = {
  searchParams: Promise<SearchParams>
}
const TicketsPage = async ({ searchParams }: TicketsPageParams) => {
  const params = await searchParams
  const { user } = await getAuth()

  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading title="My tickets" description="All your tickets at one place" />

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
            userId={user?.id}
          />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default TicketsPage
