import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { prisma } from "@/lib/prisma"

export const getMembership = async ({
  organizationId,
  userId,
}: {
  organizationId: string
  userId: string
}) => {
  await getAuthOrRedirect()

  const membership = await prisma.membership.findUnique({
    where: {
      membershipId: {
        organizationId,
        userId,
      },
    },
  })

  return membership
}
