import Link from "next/link"
import { ticketsPath } from "@/paths"

const HomePage = () => (
  <div className="flex flex-1 flex-col gap-y-8">
    <div>
      <h2 className="text-3xl font-bold tracking-tight">Home page</h2>
      <p className="text-muted-foreground text-sm">Your home place to start</p>
    </div>
    <div className="flex flex-col items-center">
      <Link href={ticketsPath()} className="underline">
        Go to Tickets
      </Link>
    </div>
  </div>
)

export default HomePage
