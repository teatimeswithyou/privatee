import { ReactNode } from "react"

import { RedirectToast } from "@/components/redirect-toast"

type TemplateProps = { children: ReactNode }

export default function Template({ children }: TemplateProps) {
  return (
    <>
      {children}
      <RedirectToast />
    </>
  )
}
