"use client"

import { useParams, usePathname } from "next/navigation"

import { invitationsPath, membershipsPath, organizationsPath } from "@/paths"
import { BreadCrumbs } from "@/components/breadcrumbs"

export const OrganizationBreadcrumbs = () => {
  const params = useParams<{ organizationId: string }>()
  const pathName = usePathname()

  const title = {
    memberships: "Memberships" as const,
    invitations: "Invitations" as const,
  }[pathName.split("/").at(-1) as "memberships" | "invitations"]

  return (
    <BreadCrumbs
      breadcrumbs={[
        {
          title: "Organizations",
          href: organizationsPath(),
        },
        {
          title,
          href: membershipsPath(params.organizationId),
          dropdown: [
            {
              title: "Memberships",
              href: membershipsPath(params.organizationId),
            },
            {
              title: "Invitations",
              href: invitationsPath(params.organizationId),
            },
          ],
        },
      ]}
    />
  )
}
