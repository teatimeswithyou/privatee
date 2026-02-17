"use server"

import { revalidatePath } from "next/cache"
import z from "zod"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { getStripeProvisioningByOrganization } from "@/features/stripe/queries/get-stripe-provisioning"
import { inngest } from "@/lib/inngest"
import { prisma } from "@/lib/prisma"
import { invitationsPath } from "@/paths"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

const createInvitationSchema = z.object({
  email: z.email().min(1, { error: "Is required" }).max(191),
})

export const createInvitation = async (
  organizationId: string,
  _actionState: ActionState,
  formData: FormData
) => {
  const { user } = await getAdminOrRedirect(organizationId)

  const { allowedMembers, currentMembers } =
    await getStripeProvisioningByOrganization(organizationId)

  if (allowedMembers <= currentMembers) {
    return toActionState(
      "ERROR",
      "Upgrade your subscription to invite more members"
    )
  }

  try {
    const { email } = createInvitationSchema.parse({
      email: formData.get("email"),
    })

    const targetMembership = await prisma.membership.findFirst({
      where: {
        organizationId,
        user: {
          email,
        },
      },
    })

    if (targetMembership) {
      return toActionState("ERROR", "User already in organization")
    }

    await inngest.send({
      name: "app/invitation.created",
      data: { userId: user.id, organizationId: organizationId, email },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(invitationsPath(organizationId))

  return toActionState("SUCCESS", "User invited to organization")
}
