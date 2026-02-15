import { ReactNode } from "react"
import { Attachment } from "@prisma/client"

import { AttachmentItem } from "./attachment-item"

type AttachmentListProps = {
  attachments: Attachment[]
  buttons: (id: string) => ReactNode[]
}

export const AttachmentList = ({
  attachments,
  buttons,
}: AttachmentListProps) => {
  return (
    <div className="mx-2 mb-4 flex flex-col gap-y-2">
      {attachments.map((attachment) => (
        <AttachmentItem
          key={attachment.id}
          attachment={attachment}
          buttons={buttons(attachment.id)}
        />
      ))}
    </div>
  )
}
