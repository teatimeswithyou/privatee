"use client"

import { useActionState } from "react"

import { Input } from "@/components/ui/input"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"

import { createAttachments } from "../action/create-attachments"
import { ACCEPTED } from "../constants"

type AttachmentCreateFormProps = {
  ticketId: string
}

export const AttachmentCreateForm = ({
  ticketId,
}: AttachmentCreateFormProps) => {
  const [actionState, action] = useActionState(
    createAttachments.bind(null, ticketId),
    EMPTY_ACTION_STATE
  )
  return (
    <Form action={action} actionState={actionState}>
      <Input
        name="files"
        id="files"
        type="file"
        multiple
        accept={ACCEPTED.join(",")}
      />
      <FieldError actionState={actionState} name="files" />

      <SubmitButton label="Upload" />
    </Form>
  )
}
