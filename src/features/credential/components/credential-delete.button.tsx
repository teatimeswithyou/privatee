"use client"

import { useRouter } from "next/navigation"
import { LucideLoaderCircle, LucideTrash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useConfirmDialog } from "@/components/confirm-dialog"

import { deleteCredential } from "../actions/delete-credential"

type CredentialDeleteButtonProps = {
  organizationId: string
  secretId: string
}

export const CredentialDeleteButton = ({
  organizationId,
  secretId,
}: CredentialDeleteButtonProps) => {
  const router = useRouter()

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteCredential.bind(null, {
      organizationId,
      secretId,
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
