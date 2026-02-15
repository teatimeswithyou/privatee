"use client"

import { useRouter } from "next/navigation"
import { LucideLoaderCircle, LucideTrash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useConfirmDialog } from "@/components/confirm-dialog"

import { deleteAttachment } from "../action/delete-attachment"

type AttachmentDeleteButtonProps = {
  id: string
  onDeleteAttachment?: (id: string) => void
}

export const AttachmentDeleteButton = ({
  id,
  onDeleteAttachment,
}: AttachmentDeleteButtonProps) => {
  const router = useRouter()

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteAttachment.bind(null, id),
    trigger: (isPending) => (
      <Button variant="ghost" size="xs">
        {isPending ? (
          <LucideLoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <LucideTrash className="h-4 w-4" />
        )}
      </Button>
    ),
    onSuccess: () => {
      onDeleteAttachment?.(id)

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
