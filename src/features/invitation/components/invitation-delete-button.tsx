"use client"

import { useRouter } from "next/navigation"
import { LucideLoaderCircle, LucideTrash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useConfirmDialog } from "@/components/confirm-dialog"

import { deleteInvitation } from "../actions/delete-invitation"

type InvitationDeleteButtonProps = {
  organizationId: string
  email: string
}

export const InvitationDeleteButton = ({
  organizationId,
  email,
}: InvitationDeleteButtonProps) => {
  const router = useRouter()

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteInvitation.bind(null, {
      organizationId,
      email,
    }),
    trigger: (isPending) => (
      <Button variant="destructive" size="icon">
        {isPending ? (
          <LucideLoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <LucideTrash className="h-4 w-4" />
        )}
      </Button>
    ),
    onSuccess: () => {
      router.refresh()
    },
  })
  return (
    <>
      {deleteButton}
      {deleteDialog}
    </>
  )
}
