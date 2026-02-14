"use server"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

export const deleteInvitation = async ({
  email,
  organizationId,
}: {
  email: string
  organizationId: string
}) => {
  await getAdminOrRedirect(organizationId)

  try {
    const invitation = await prisma.invitation.findUnique({
      where: {
        invitationId: {
          email,
          organizationId,
        },
      },
    })

    if (!invitation) {
      return toActionState("ERROR", "Invitation not found")
    }

    await prisma.invitation.delete({
      where: {
        invitationId: {
          email,
          organizationId,
        },
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  return toActionState("SUCCESS", "Invitation Deleted")
}
