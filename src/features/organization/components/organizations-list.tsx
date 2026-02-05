import { getAuth } from "@/features/auth/queries/get-auth"

import { getOrganizationsByUserId } from "../queries/get-organizations-by-user"

export const OrganizationsList = async () => {
  const { user } = await getAuth()
  const organizations = await getOrganizationsByUserId(user?.id)
  return (
    <div>
      {organizations.map((el) => (
        <div key={el.id}>name: {el.name}</div>
      ))}
    </div>
  )
}
