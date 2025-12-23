import { ReactElement } from "react"

export type NavItem = {
  title: string
  icon: ReactElement<HTMLElement>
  href: string

  separator?: boolean
}
