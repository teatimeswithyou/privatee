"use client"

import { useActionState } from "react"
import { Ticket } from "@prisma/client"
import { toast } from "sonner"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { FieldError } from "@/components/form/field-error"
import { useActionFeedback } from "@/components/form/hooks/use-action-feedback"
import { SubmitButton } from "@/components/form/submit-button"
import { EMPTY_ACTION_STATE } from "@/components/form/utils/to-action-state"

import { upsertTicket } from "../actions/upsert-ticket"

type TicketUpdateFormProps = {
  ticket?: Ticket
}

export const TicketUpsertForm = ({ ticket }: TicketUpdateFormProps) => {
  const [actionState, action] = useActionState(
    upsertTicket.bind(null, ticket?.id),
    EMPTY_ACTION_STATE
  )

  useActionFeedback(actionState, {
    onSuccess: ({ actionState }) => {
      toast.success(actionState.message)
    },
    onError: ({ actionState }) => {
      toast.error(actionState.message)
    },
  })

  return (
    <form action={action} className="flex flex-col gap-y-2">
      <Label htmlFor="title">Title</Label>
      <Input
        id="title"
        type="text"
        name="title"
        defaultValue={
          (actionState?.payload?.get("title") as string) || ticket?.title
        }
      />
      <FieldError actionState={actionState} name="title" />

      <Label htmlFor="content">Content</Label>
      <Textarea
        id="content"
        defaultValue={
          (actionState?.payload?.get("content") as string) || ticket?.content
        }
        name="content"
      />
      <FieldError actionState={actionState} name="content" />

      <SubmitButton label={ticket ? "Edit" : "Create"} />
    </form>
  )
}
