import { Suspense } from "react"

import { MembershipList } from "@/features/membership/components/membership-list"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"

type MembershipsPageProps = {
  params: Promise<{ organizationId: string }>
}

const MembershipPage = async ({ params }: MembershipsPageProps) => {
  const { organizationId } = await params

  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading
        title="Memberships"
        description="Manage members in your organization"
      />

      <Suspense fallback={<Spinner />}>
        <MembershipList organizationId={organizationId} />
      </Suspense>
    </div>
  )
}

export default MembershipPage
