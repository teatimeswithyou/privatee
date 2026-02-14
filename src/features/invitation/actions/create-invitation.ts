"use server"

import { revalidatePath } from "next/cache"
import z from "zod"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { invitationsPath } from "@/paths"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"
import { prisma } from "@/lib/prisma"

const createInvitationSchema = z.object({
  email: z.email().min(1, {error: "Is required"}).max(191)
})

export const createInvitation = async (
  organizationId: string,
  _actionState: ActionState,
  formData: FormData
) => {
  await getAdminOrRedirect(organizationId)

  try {
    const { email } = createInvitationSchema.parse({
      email: formData.get("email"),
    })

    const targetMembership = await prisma.membership.findFirst({
      where: {
        organizationId,
        user: {
          email
        }
      }
    })

    if (targetMembership) {
      return toActionState("ERROR", "User already in organization")
    }

    // TODO: invite by email
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(invitationsPath(organizationId))

  return toActionState("SUCCESS", "User invited to organization")
}
