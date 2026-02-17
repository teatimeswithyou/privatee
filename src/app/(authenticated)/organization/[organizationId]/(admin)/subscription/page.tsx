import Link from "next/link"
import { LucideSettings } from "lucide-react"

import { CustomerPortalForm } from "@/features/stripe/components/customer-portal.form"
import { pricingPath } from "@/paths"
import { Button } from "@/components/ui/button"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"

import { OrganizationBreadcrumbs } from "../_navigation/tabs"

type SubscriptionPageProps = {
  params: Promise<{ organizationId: string }>
}

const SubscriptionPage = async ({ params }: SubscriptionPageProps) => {
  const { organizationId } = await params

  return (
    <div className="flex flex-1 flex-col gap-y-8">
      <Heading
        title="Subscription"
        description="Manage your subscription"
        tabs={<OrganizationBreadcrumbs />}
        actions={
          <CustomerPortalForm organizationId={organizationId}>
            <>
              <LucideSettings className="h-4 w-4" />
              Manage Subscription
            </>
          </CustomerPortalForm>
        }
      />

      <Placeholder
        label="No subscription for this organization"
        button={
          <Button asChild variant="outline">
            <Link href={pricingPath()}>Go to Pricing</Link>
          </Button>
        }
      />
    </div>
  )
}

export default SubscriptionPage
