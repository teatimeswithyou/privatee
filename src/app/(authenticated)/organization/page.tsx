import { Suspense } from "react"
import Link from "next/link"
import { LucidePlus } from "lucide-react"
import { ErrorBoundary } from "react-error-boundary"

import { OrganizationsList } from "@/features/organization/components/organizations-list"
import { organizationsCreatesPath } from "@/paths"
import { Button } from "@/components/ui/button"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"

const OrganizationPage = async () => {
  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading
        title="Organizations"
        description="All your organizations"
        actions={
          <Button asChild>
            <Link href={organizationsCreatesPath()}>
              <LucidePlus className="h-4 w-4" /> Create Organization
            </Link>
          </Button>
        }
      />

      <ErrorBoundary fallback={<Placeholder label="Something went wrong!" />}>
        <Suspense fallback={<Spinner />}>
          <OrganizationsList />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default OrganizationPage
