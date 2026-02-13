"use server"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { prisma } from "@/lib/prisma"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { getMemberships } from "../queries/get-memberships"

type deleteMembershipProps = {
  organizationId: string
  userId: string
}

export const deleteMembership = async ({
  organizationId,
  userId,
}: deleteMembershipProps) => {
  await getAuthOrRedirect()

  const memberships = getMemberships(organizationId)

  const isLastMembership = (await (memberships ?? ["1"])).length === 1

  if (isLastMembership) {
    return toActionState(
      "ERROR",
      "You can't delete the last membership of an organization"
    )
  }

  try {
    await prisma.membership.delete({
      where: {
        organizationId_userId: {
          organizationId,
          userId,
        },
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  return toActionState("SUCCESS", "The Membership has been deleted")
}
