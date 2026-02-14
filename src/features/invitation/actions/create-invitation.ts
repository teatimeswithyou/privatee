"use server"

import { revalidatePath } from "next/cache"
import z from "zod"

import { getAdminOrRedirect } from "@/features/membership/queries/get-admin-or-redirect"
import { prisma } from "@/lib/prisma"
import { invitationsPath } from "@/paths"
import {
  ActionState,
  fromErrorToActionState,
  toActionState,
} from "@/components/form/utils/to-action-state"

import { generateInvitationLink } from "../utils/generate-invitation-link"

const createInvitationSchema = z.object({
  email: z.email().min(1, { error: "Is required" }).max(191),
})

export const createInvitation = async (
  organizationId: string,
  _actionState: ActionState,
  formData: FormData
) => {
  const { user } = await getAdminOrRedirect(organizationId)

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

    const emailInvitationLink = await generateInvitationLink({
      invitedByUserId: user.id,
      organizationId,
      email,
    })

    // TODO: send to email
    console.log("emailInvitationLink: ", emailInvitationLink)
  } catch (error) {
    return fromErrorToActionState(error)
  }

  revalidatePath(invitationsPath(organizationId))

  return toActionState("SUCCESS", "User invited to organization")
}
