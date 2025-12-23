import { User as AuthUser } from "lucia"

type Entity = {
  userId: string | null
}
export const isOwner = (
  authUser: AuthUser | undefined | null,
  entity: Entity | undefined | null
) => {
  if (!entity?.userId) {
    return false
  }

  if (!authUser) {
    return false
  }

  if (entity.userId === authUser.id) {
    return true
  }

  return false
}
