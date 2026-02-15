"use client"

import { ReactNode, useActionState } from "react"
import { AttachmentEntity } from "@prisma/client"

import { Input } from "@/components/ui/input"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"

import { createAttachments } from "../action/create-attachments"
import { ACCEPTED } from "../constants"

type AttachmentCreateFormProps = {
  entityId: string
  entity: AttachmentEntity
  buttons?: ReactNode
  onSuccess?: () => void
}

export const AttachmentCreateForm = ({
  entityId,
  entity,
  buttons,
  onSuccess,
}: AttachmentCreateFormProps) => {
  const [actionState, action] = useActionState(
    createAttachments.bind(null, { entityId, entity }),
    EMPTY_ACTION_STATE
  )

  return (
    <Form action={action} actionState={actionState} onSuccess={onSuccess}>
      <Input
        name="files"
        id="files"
        type="file"
        multiple
        accept={ACCEPTED.join(",")}
      />
      <FieldError actionState={actionState} name="files" />
      {buttons || <SubmitButton label="Upload" />}
    </Form>
  )
}
