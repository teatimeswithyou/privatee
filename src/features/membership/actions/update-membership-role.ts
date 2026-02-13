"use server"

import { MembershipRole } from "@prisma/client"

import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { prisma } from "@/lib/prisma"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { getMemberships } from "../queries/get-memberships"
import { revalidatePath } from "next/cache"
import { membershipsPath } from "@/paths"

export const updateMembershipRole = async ({
  organizationId,
  userId,
  membershipRole,
}: {
  organizationId: string
  userId: string
  membershipRole: MembershipRole
}) => {
  await getAuthOrRedirect()
  const memberships = (await getMemberships(organizationId)) ?? []

  // Check if Membership exists
  const targetMembership = memberships.find(
    (membership) => membership.userId === userId
  )

  if (!targetMembership) {
    return toActionState("ERROR", "Membership not found")
  }

  // check if last admin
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

  try {
    await prisma.membership.update({
      where: {
        membershipId: {
          organizationId,
          userId,
        },
      },
      data: {
        memberShipRole: membershipRole,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(membershipsPath(organizationId))

  return toActionState("SUCCESS", "The role has been updated")
}
