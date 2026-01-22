"use client"

import { Textarea } from "@/components/ui/textarea"
import { createComment } from "../actions/create-comment"
import { SubmitButton } from "@/components/form/submit-button"
import { Form } from "@/components/form/form"
import { useActionState } from "react"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"
import { FieldError } from "@/components/form/field-error"

type CommentCreateFormProps = {
  ticketId: string
}

export const CreateCommentForm = ({ ticketId }: CommentCreateFormProps) => {
  const [actionState, action] = useActionState(
    createComment.bind(null, ticketId),
    EMPTY_ACTION_STATE
  )

  return (
    <Form actionState={actionState} action={action}>
      <Textarea name="content" placeholder="What's on your mind ..." />
      <FieldError name="content" actionState={actionState} />

      <SubmitButton label="Comment" />
    </Form>
  )
}
