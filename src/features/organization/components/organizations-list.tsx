import { format } from "date-fns/format"
import {
  LucideArrowLeftRight,
  LucideExternalLink,
  LucidePencil,
  LucideTrash,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { getOrganizationsByUser } from "../queries/get-organizations-by-user"

export const OrganizationsList = async () => {
  const organizations = await getOrganizationsByUser()

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Joined At</TableHead>
            <TableHead>Members</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {organizations.map((org) => {
            const switchButton = (
              <Button variant="outline" size="icon">
                <LucideArrowLeftRight className="h-4 w-4" />
              </Button>
            )
            const detailButton = (
              <Button variant="outline" size="icon">
                <LucideExternalLink className="h-4 w-4" />
              </Button>
            )
            const editButton = (
              <Button variant="outline" size="icon">
                <LucidePencil className="h-4 w-4" />
              </Button>
            )
            const deleteButton = (
              <Button variant="destructive" size="icon">
                <LucideTrash className="h-4 w-4" />
              </Button>
            )

            const buttons = (
              <>
                {switchButton}
                {detailButton}
                {editButton}
                {deleteButton}
              </>
            )

            return (
              <TableRow key={org.id}>
                <TableCell>{org.id}</TableCell>
                <TableCell>{org.name}</TableCell>
                <TableCell>
                  {format(org.membershipByUser.joinedAt, "yyyy-MM-dd, HH:mm")}
                </TableCell>
                <TableCell>{org._count.memberships}</TableCell>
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
