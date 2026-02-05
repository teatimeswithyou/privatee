import { format } from "date-fns/format"

import { getOrganizationsByUser } from "../queries/get-organizations-by-user"

export const OrganizationsList = async () => {
  const organizations = await getOrganizationsByUser()

  return (
    <div>
      {organizations.map((organization) => (
        <div key={organization.id}>
          <div>name: {organization.name}</div>
          <div>
            Joined At:{" "}
            {format(
              organization.membershipByUser.joinedAt,
              "yyyy-MM-dd, HH:mm"
            )}
          </div>

          <div>Members: {organization._count.memberships}</div>
        </div>
      ))}
    </div>
  )
}
