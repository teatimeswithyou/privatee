"use server"

import { cookies } from "next/headers"

export const getCookieByKey = async (key: string) => {
  const res = await cookies()

  const cookie = res.get(key)
  if (!cookie) {
    return null
  }
  return cookie.value
}

export const setCookieByKey = async (key: string, value: string) => {
  const cookie = await cookies()
  cookie.set(key, value)
}

export const deleteCookieByKey = async (key: string) => {
  const cookie = await cookies()
  cookie.delete(key)
}
