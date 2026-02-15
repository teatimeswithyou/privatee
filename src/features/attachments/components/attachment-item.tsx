import { ReactNode } from "react"
import { Attachment } from "@prisma/client"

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
      <p className="text-sm">{attachment.name}</p>
      {buttons}
    </div>
  )
}
