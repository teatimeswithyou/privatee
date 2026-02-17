"use server"

import { redirect } from "next/navigation"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import { signInPath } from "@/paths"
import { toActionState } from "@/components/form/utils/to-action-state"

type CreateCheckoutSessionArgs = {
  organizationId?: string | null
  priceId: string
}

export const createCheckoutSession = async ({
  organizationId,
  priceId,
}: CreateCheckoutSessionArgs) => {
  if (!organizationId) {
    redirect(signInPath())
  }

  await getAdminOrRedirect(organizationId)

  const stripeCustomer = await prisma.stripeCustomer.findUnique({
    where: {
      organizationId,
    },
  })

  if (!stripeCustomer) {
    return toActionState("ERROR", "Stripe customer not found")
  }

  // TODO

  // if (!session.url) {
  //   return toActionState("ERROR", "Session URL could not be created")
  // }

  return toActionState("SUCCESS", "test")
}
