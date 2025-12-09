"use client"

import { Ticket } from "@prisma/client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { SubmitButton } from "@/components/form/submit-button"

import { upsertTicket } from "../actions/upsert-ticket"

type TicketUpdateFormProps = {
  ticket?: Ticket
}

export const TicketUpsertForm = ({ ticket }: TicketUpdateFormProps) => {
  return (
    <form
      action={upsertTicket.bind(null, ticket?.id)}
      className="flex flex-col gap-y-2"
    >
      <Label htmlFor="title">Title</Label>
      <Input id="title" type="text" name="title" defaultValue={ticket?.title} />

      <Label htmlFor="content">Content</Label>
      <Textarea id="content" defaultValue={ticket?.content} name="content" />

      <SubmitButton label={ticket ? "Edit" : "Create"} />
    </form>
  )
}
