"use client"

import { useRouter } from "next/navigation"
import { LucideLoaderCircle, LucideTrash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useConfirmDialog } from "@/components/confirm-dialog"

import { deleteOrganization } from "../actions/delete-organization"

type OrganizationDeleteButtonProps = {
  organizationId: string
}

export const OrganizationDeleteButton = ({
  organizationId,
}: OrganizationDeleteButtonProps) => {
  const router = useRouter()

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteOrganization.bind(undefined, organizationId),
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
      {deleteDialog}
      {deleteButton}
    </>
  )
}
