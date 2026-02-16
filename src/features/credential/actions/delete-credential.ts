"use server"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import {
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

type DeleteCredentialArgs = {
  secretId: string
  organizationId: string
}

export const deleteCredential = async ({
  secretId,
  organizationId,
}: DeleteCredentialArgs) => {
  await getAdminOrRedirect(organizationId)

  try {
    const secret = await prisma.credential.findUnique({
      where: {
        id: secretId,
      },
    })

    if (!secret) {
      return toActionState("ERROR", "Secret not found")
    }

    await prisma.credential.delete({
      where: {
        id: secretId,
      },
    })
  } catch (error) {
    return fromErrorToActionState(error)
  }

  return toActionState("SUCCESS", "Secret successfully deleted")
}
