"use server"

import { cache } from "react"
import { cookies } from "next/headers"

import { lucia } from "@/lib/lucia"

export const getAuth = cache(async () => {
  const sessionId =
    (await cookies()).get(lucia.sessionCookieName)?.value ?? null

  if (!sessionId) {
    return {
      user: null,
      session: null,
    }
  }

  const result = await lucia.validateSession(sessionId)
  try {
    if (result.session && result.session.fresh) {
      const sessionCookie = lucia.createSessionCookie(result.session.id)

      const cks = await cookies()

      cks.set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes)
    }

    if (!result.session) {
      const sessionCookie = lucia.createBlankSessionCookie()

      const cks = await cookies()
      cks.set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes)
    }
  } catch {
    // do nothing in RSC
  }

  return result
})
