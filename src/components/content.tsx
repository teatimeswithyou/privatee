import { ReactNode, SyntheticEvent } from "react"
import Link from "next/link"
import Linkify from "linkify-react"
import { IntermediateRepresentation } from "linkifyjs"

import { getBaseUrl } from "@/utils/url"

type ContentProps = {
  children: ReactNode
}

const renderLink = ({ attributes, content }: IntermediateRepresentation) => {
  const { href, ...props } = attributes

  const isInternal = href.includes(getBaseUrl())

  const url = isInternal ? href.replace(getBaseUrl(), "") : href

  let maybeParsedContent = content
  if (url.startsWith("/tickets/")) {
    maybeParsedContent = url.replace("/tickets/", "Ticket: #")
  }

  const handleClick = (event: SyntheticEvent) => {
    if (!isInternal) {
      if (!confirm("Are you sure that you want to leave this page?")) {
        event.preventDefault()
      }
    }
  }

  return (
    <Link href={url} {...props} onClick={handleClick} className="underline">
      {maybeParsedContent}
    </Link>
  )
}

export const Content = ({ children }: ContentProps) => {
  return (
    <Linkify
      as="p"
      className="whitespace-pre-line"
      options={{ render: renderLink }}
    >
      {children}
    </Linkify>
  )
}
