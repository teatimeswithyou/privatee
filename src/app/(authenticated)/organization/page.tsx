import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"

import { OrganizationsList } from "@/features/organization/components/organizations-list"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"

const OrganizationPage = async () => {
  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading title="Organizations" description="All your organizations" />

      <ErrorBoundary fallback={<Placeholder label="Something went wrong!" />}>
        <Suspense fallback={<Spinner />}>
          <OrganizationsList />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default OrganizationPage
