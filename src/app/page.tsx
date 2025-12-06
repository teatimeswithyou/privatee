import Link from "next/link"
import { ticketsPath } from "@/paths"

import { Heading } from "@/components/heading"

const HomePage = () => (
  <div className="flex flex-1 flex-col gap-y-8">
    <Heading title="Home page" description="Your home place to start" />

    <div className="flex flex-col items-center">
      <Link href={ticketsPath()} className="underline">
        Go to Tickets
      </Link>
    </div>
  </div>
)

export default HomePage
