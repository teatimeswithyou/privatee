"use client"

import { useActionState } from "react"

import { Textarea } from "@/components/ui/textarea"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"

import { createComment } from "../actions/create-comment"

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
