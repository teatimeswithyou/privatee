import Link from "next/link"
import { ticketsPath } from "@/paths"

import { Button } from "@/components/ui/button"
import { Placeholder } from "@/components/placeholder"

export default function NotFound() {
  return (
    <Placeholder
      label="Ticket not found"
      button={
        <Button asChild variant="outline">
          <Link href={ticketsPath()}>Back to tickets</Link>
        </Button>
      }
    />
  )
}
