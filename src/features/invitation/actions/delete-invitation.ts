"use server"

import { toActionState } from "@/components/form/utils/to-action-state"

export const deleteInvitation = async ({
  email,
  organizationId,
}: {
  email: string
  organizationId: string
}) => {
  return toActionState("SUCCESS", "Deleted invitation")
}
