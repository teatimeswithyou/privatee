import { format } from "date-fns/format"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Placeholder } from "@/components/placeholder"

import { getInvitations } from "../queries/get-invitations"
import { InvitationDeleteButton } from "./invitation-delete-button"

type InvitationsListProps = {
  organizationId: string
}

export const InvitationsList = async ({
  organizationId,
}: InvitationsListProps) => {
  const invitations = await getInvitations(organizationId)

  if (!invitations.length) {
    return <Placeholder label="No invitations for this organization" />
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Email</TableHead>
            <TableHead>Invited At</TableHead>
            <TableHead>Invited By</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {invitations.map((invitation) => {
            const deleteButton = (
              <>
                <InvitationDeleteButton
                  organizationId={invitation.organizationId}
                  email={invitation.email}
                />
              </>
            )

            const buttons = <>{deleteButton}</>

            return (
              <TableRow key={invitation.email}>
                <TableCell>{invitation.email}</TableCell>
                <TableCell>
                  {format(invitation.createdAt, "yyyy-MM-dd, HH:mm")}
                </TableCell>
                <TableCell>
                  {invitation.invitedByUser?.username} (
                  {invitation.invitedByUser?.email})
                </TableCell>
                <TableCell className="flex justify-end gap-x-2">
                  {buttons}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </>
  )
}
