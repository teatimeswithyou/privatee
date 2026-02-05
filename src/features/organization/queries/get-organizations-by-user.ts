import { prisma } from "@/lib/prisma"

export const getOrganizationsByUserId = async (userId: string | undefined | null) => {
  if (!userId) {
    return []
  }

  const organizations = await prisma.organization.findMany({
    where: {
      memberships: {
        some: {
          userId
        }
      }
    },
    include: {
      memberships: true
    }
  })

  return organizations
}
