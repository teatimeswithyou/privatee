import { CardCompact } from "@/components/card-compact"

import { AttachmentCreateForm } from "./attachment-create-form"

type AttachmentsProps = {
  ticketId: string
  isOwner: boolean
}

export const Attachments = ({ ticketId, isOwner }: AttachmentsProps) => {
  return (
    <CardCompact
      title="Attachments"
      description="Attached images or PDFs"
      content={
        <>
          {
            // TODO: list

            isOwner && <AttachmentCreateForm ticketId={ticketId} />
          }
        </>
      }
    />
  )
}
