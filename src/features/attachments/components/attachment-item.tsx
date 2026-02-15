import { ReactNode } from "react"
import Link from "next/link"
import { Attachment } from "@prisma/client"
import { LucideArrowUpRightFromSquare } from "lucide-react"

import { attachmentDownloadPath } from "@/paths"

type AttachmentItemProps = {
  attachment: Attachment
  buttons: ReactNode
}

export const AttachmentItem = ({
  attachment,
  buttons,
}: AttachmentItemProps) => {
  return (
    <div className="flex items-center justify-between">
      <Link
        href={attachmentDownloadPath(attachment.id)}
        className="flex items-center gap-x-2 truncate text-sm"
      >
        <LucideArrowUpRightFromSquare className="h-4 w-4" />
        {attachment.name}
      </Link>
      {buttons}
    </div>
  )
}
