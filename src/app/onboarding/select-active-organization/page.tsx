import { Suspense } from "react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { LucidePlus } from "lucide-react"

import { OrganizationsList } from "@/features/organization/components/organizations-list"
import { getOrganizationsByUser } from "@/features/organization/queries/get-organizations-by-user"
import { onboardingPath, organizationsPath } from "@/paths"
import { Button } from "@/components/ui/button"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"

const SelectActiveOrganizationPage = async () => {
  const organizations = await getOrganizationsByUser()

  const hasActive = organizations.some((org) => org.membershipByUser.isActive)

  if (hasActive) {
    redirect(organizationsPath())
  }
  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading
        title="Select Organization"
        description="pick one organization to work with"
        actions={
          <Button asChild>
            <Link href={onboardingPath()}>
              <LucidePlus className="h-4 w-4" /> Create Organization
            </Link>
          </Button>
        }
      />

      <Suspense fallback={<Spinner />}>
        <OrganizationsList limitedAccess />
      </Suspense>
    </div>
  )
}

export default SelectActiveOrganizationPage
