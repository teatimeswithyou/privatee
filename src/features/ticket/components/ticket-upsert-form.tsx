"use client"

import { useTransition } from "react"
import { Ticket } from "@prisma/client"
import { LucideLoaderCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import { upsertTicket } from "../actions/upsert-ticket"

type TicketUpdateFormProps = {
  ticket?: Ticket
}

export const TicketUpsertForm = ({ ticket }: TicketUpdateFormProps) => {
  const [isPending, startTransition] = useTransition()

  const upsertTicketAction = (formData: FormData) => {
    startTransition(async () => {
      await upsertTicket.bind(null, ticket?.id)(formData)
    })
  }

  return (
    <form action={upsertTicketAction} className="flex flex-col gap-y-2">
      <Label htmlFor="title">Title</Label>
      <Input id="title" type="text" name="title" defaultValue={ticket?.title} />

      <Label htmlFor="content">Content</Label>
      <Textarea id="content" defaultValue={ticket?.content} name="content" />

      <Button disabled={isPending} type="submit">
        {isPending && (
          <LucideLoaderCircle className="mr-2 h-4 w-4 animate-spin" />
        )}
        {ticket ? "Edit" : "Create"}
      </Button>
    </form>
  )
}
