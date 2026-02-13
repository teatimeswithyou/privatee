import { ReactNode } from "react"
import Link from "next/link"
import { format } from "date-fns/format"
import {
  LucideArrowLeftRight,
  LucideExternalLink,
  LucidePencil,
} from "lucide-react"

import { MembershipDeleteButton } from "@/features/membership/components/membership-delete-button"
import { membershipsPath } from "@/paths"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { SubmitButton } from "@/components/form/submit-button"

import { getOrganizationsByUser } from "../queries/get-organizations-by-user"
import { OrganizationDeleteButton } from "./organization-delete-button"
import { OrganizationSwitchButton } from "./organization-switch-button"

type OrganizationsListProps = {
  limitedAccess?: boolean
}

export const OrganizationsList = async ({
  limitedAccess = false,
}: OrganizationsListProps) => {
  const organizations = await getOrganizationsByUser()

  const hasActive = organizations.some((org) => org.membershipByUser.isActive)

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Joined At</TableHead>
            <TableHead>Members</TableHead>
            <TableHead>Role</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {organizations.map((org) => {
            const isActive = org.membershipByUser.isActive

            const isAdmin = org.membershipByUser.membershipRole === "ADMIN"

            const renderPlaceholderButton = (button: ReactNode) =>
              isAdmin ? (
                button
              ) : (
                <Button size="icon" disabled className="disabled:opacity-0" />
              )

            const switchButton = (
              <OrganizationSwitchButton
                organizationId={org.id}
                trigger={
                  <SubmitButton
                    variant={
                      !hasActive
                        ? "secondary"
                        : isActive
                          ? "default"
                          : "outline"
                    }
                    label={
                      !hasActive ? "Activate" : isActive ? "Active" : "Switch"
                    }
                    icon={<LucideArrowLeftRight />}
                  />
                }
              />
            )

            const leaveButton = (
              <MembershipDeleteButton
                organizationId={org.id}
                userId={org.membershipByUser.userId}
              />
            )

            const detailButton = (
              <Button variant="outline" size="icon">
                <Link href={membershipsPath(org.id)}>
                  <LucideExternalLink className="h-4 w-4" />
                </Link>
              </Button>
            )
            const editButton = (
              <Button variant="outline" size="icon">
                <LucidePencil className="h-4 w-4" />
              </Button>
            )
            const deleteButton = (
              <OrganizationDeleteButton organizationId={org.id} />
            )

            const buttons = (
              <>
                {switchButton}
                {limitedAccess ? null : renderPlaceholderButton(detailButton)}
                {limitedAccess ? null : renderPlaceholderButton(editButton)}
                {limitedAccess ? null : leaveButton}
                {limitedAccess ? null : renderPlaceholderButton(deleteButton)}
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
                <TableCell>{org.membershipByUser.membershipRole}</TableCell>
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
