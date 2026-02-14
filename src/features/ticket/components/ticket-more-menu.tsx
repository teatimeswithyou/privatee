"use client"

import { ReactNode } from "react"
import { TicketStatus } from "@prisma/client"
import { LucideTrash } from "lucide-react"
import { toast } from "sonner"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useConfirmDialog } from "@/components/confirm-dialog"

import { deleteTicket } from "../actions/delete-ticket"
import { updateTicketStatus } from "../actions/update-ticket-status"
import { TICKET_STATUS_LABELS } from "../constants"
import { TicketWithMetadata } from "../types"

type TicketMoreMenuProps = {
  ticket: TicketWithMetadata
  trigger: ReactNode
}
export const TicketMoreMenu = ({ ticket, trigger }: TicketMoreMenuProps) => {
  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteTicket.bind(this, ticket.id),
    trigger: (
      <DropdownMenuItem disabled={!ticket.permissions.canDeleteTicket}>
        <LucideTrash className="mr-2 h-4 w-4" />
        <span>Delete</span>
      </DropdownMenuItem>
    ),
  })

  const handleUpdateTicketStatus = async (value: string) => {
    const promise = updateTicketStatus(ticket.id, value as TicketStatus)

    toast.promise(promise, {
      loading: "Updating status",
    })

    const result = await promise

    if (result.status === "ERROR") {
      toast.error(result.message)
    } else if (result.status === "SUCCESS") {
      toast.success(result.message)
    }
  }

  const ticketStatusRadioGroupStatus = (
    <DropdownMenuRadioGroup
      value={ticket.status}
      onValueChange={handleUpdateTicketStatus}
    >
      {(Object.keys(TICKET_STATUS_LABELS) as TicketStatus[]).map((key) => (
        <DropdownMenuRadioItem key={key} value={key}>
          {TICKET_STATUS_LABELS[key]}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  )
  return (
    <>
      {deleteDialog}

      <DropdownMenu>
        <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" side="right">
          {ticketStatusRadioGroupStatus}
          {deleteButton}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
