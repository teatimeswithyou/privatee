"use client"

import { useActionState } from "react"

import { ACCEPTED } from "@/features/attachments/constants"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FieldError } from "@/components/form/field-error"
import { Form } from "@/components/form/form"
import { SubmitButton } from "@/components/form/submit-button"
import {
  ActionState,
  EMPTY_ACTION_STATE,
} from "@/components/form/utils/to-action-state"

import { createComment } from "../actions/create-comment"
import { CommentWithMetaData } from "../types"

type CommentCreateFormProps = {
  ticketId: string
  onCommentCreate?: (comment: CommentWithMetaData | undefined) => void
}

export const CreateCommentForm = ({
  ticketId,
  onCommentCreate,
}: CommentCreateFormProps) => {
  const [actionState, action] = useActionState(
    createComment.bind(null, ticketId),
    EMPTY_ACTION_STATE
  )

  const handleSuccess = (
    actionState: ActionState<CommentWithMetaData | undefined>
  ) => {
    onCommentCreate?.(actionState.data)
  }

  return (
    <Form onSuccess={handleSuccess} actionState={actionState} action={action}>
      <Textarea name="content" placeholder="What's on your mind ..." />
      <FieldError name="content" actionState={actionState} />

      <Input
        name="files"
        id="files"
        type="file"
        multiple
        accept={ACCEPTED.join(",")}
      />
      <FieldError name="files" actionState={actionState} />

      <SubmitButton label="Comment" />
    </Form>
  )
}
