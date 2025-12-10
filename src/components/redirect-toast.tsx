"use client"

import { useEffect } from "react"
import { deleteCookieByKey, getCookieByKey } from "@/actions/cookies"
import { toast } from "sonner"

export const RedirectToast = () => {
  useEffect(() => {
    const showCookieToast = async () => {
      const message = await getCookieByKey("toast")

      if (message) {
        toast.success(message)
        await deleteCookieByKey("toast")
      }
    }

    showCookieToast()
  })

  return null
}
