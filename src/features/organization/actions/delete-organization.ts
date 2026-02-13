"use server"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { getOrganizationsByUser } from "../queries/get-organizations-by-user"

export const deleteOrganization = async (organizationId: string) => {
  await getAdminOrRedirect(organizationId)
  try {
    const organizations = await getOrganizationsByUser()
    const canDelete = organizations.some((org) => org.id === organizationId)

    if (!canDelete) {
      return toActionState("ERROR", "Not a member of this organization")
    }

    await prisma.organization.delete({
      where: {
        id: organizationId,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  return toActionState("SUCCESS", "Organization Deleted")
}
