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
  const { user } = await getAuthOrRedirect()
  const memberships = (await getMemberships(organizationId)) ?? []

  // Check if it's the last membership
  const isLastMembership = memberships.length <= 1

  if (isLastMembership) {
    return toActionState(
      "ERROR",
      "You can't delete the last membership of an organization"
    )
  }

  // Check if Membership exists
  const targetMembership = memberships.find(
    (membership) => membership.userId === userId
  )

  if (!targetMembership) {
    return toActionState("ERROR", "Membership not found")
  }

  // check if user is deleting last admin

  const adminMemberships = memberships.filter(
    (membership) => membership.memberShipRole === "ADMIN"
  )
  const removesAdmin = targetMembership.memberShipRole === "ADMIN"
  const isLastAdmin = adminMemberships.length <= 1

  if (removesAdmin && isLastAdmin)
    return toActionState(
      "ERROR",
      "You cannot delete the last admin of an organization"
    )

  // check if user has right to delete membership

  const myMembership = memberships.find(
    (membership) => membership.userId === user.id
  )

  const isMyself = user.id === userId
  const isAdmin = myMembership?.memberShipRole === "ADMIN"

  if (!myMembership && !isAdmin) {
    return toActionState("ERROR", "You can only delete memberships as an admin")
  }

  try {
    await prisma.membership.delete({
      where: {
        membershipId: {
          organizationId,
          userId,
        },
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  return toActionState(
    "SUCCESS",
    isMyself
      ? "You have left the organization"
      : "The membership has been deleted"
  )
}
