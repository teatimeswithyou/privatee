"use client"

import { useRouter } from "next/navigation"
import { LucideLoaderCircle, LucideLogOut } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useConfirmDialog } from "@/components/confirm-dialog"

import { deleteMembership } from "../actions/delete-membership"

type MembershipDeleteButtonProps = {
  organizationId: string
  userId: string
}

export const MembershipDeleteButton = ({
  organizationId,
  userId,
}: MembershipDeleteButtonProps) => {
  const router = useRouter()

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteMembership.bind(null, {
      organizationId,
      userId,
    }),
    trigger: (isPending) => (
      <Button variant="destructive" size="icon">
        {isPending ? (
          <LucideLoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <LucideLogOut className="h-4 w-4" />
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
