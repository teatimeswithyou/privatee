"use client"

import { LucideTrash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useConfirmDialog } from "@/components/confirm-dialog"

import { deleteComment } from "../actions/delete-comment"

type CommentButtonDelete = {
  id: string
  onDeleteComment?: (id: string) => void
}

export const CommentButtonDelete = ({
  id,
  onDeleteComment,
}: CommentButtonDelete) => {
  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteComment.bind(null, id),
    trigger: (
      <Button variant="outline" size="icon">
        <LucideTrash className="h-4 w-4" />
      </Button>
    ),
    onSuccess: () => onDeleteComment?.(id),
  })
  return (
    <>
      {deleteButton}
      {deleteDialog}
    </>
  )
}
