import { Suspense } from "react"

import { InvitationsList } from "@/features/invitation/components/invitation-list"
import { InvitationCreateButton } from "@/features/invitation/components/invitatition-create-button"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"

import { OrganizationBreadcrumbs } from "../_navigation/tabs"

type InvitationsPageProps = {
  params: Promise<{ organizationId: string }>
}

const InvitationPage = async ({ params }: InvitationsPageProps) => {
  const { organizationId } = await params

  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading
        title="Invitations"
        description="Manage your organization's invitations"
        tabs={<OrganizationBreadcrumbs />}
        actions={<InvitationCreateButton organizationId={organizationId} />}
      />

      <Suspense fallback={<Spinner />}>
        <InvitationsList organizationId={organizationId} />
      </Suspense>
    </div>
  )
}

export default InvitationPage
