import Link from "next/link"
import { HomePath, ticketsPath } from "@/paths"
import { LucideKanban } from "lucide-react"

import { ThemeSwitcher } from "./theme/theme-switcher"
import { buttonVariants } from "./ui/button"

export const Header = () => {
  return (
    <nav className="supports-backdrop-blur:bg-background/60 bg-background/95 fixed left-0 right-0 top-0 z-20 flex w-full justify-between border-b px-5 py-2.5 backdrop-blur">
      <div className="align-items flex gap-x-2">
        <Link
          href={HomePath()}
          className={buttonVariants({ variant: "ghost" })}
        >
          <LucideKanban strokeWidth={4} />
          <h1 className="text-lg font-semibold">Ticky</h1>
        </Link>
      </div>

      <div className="align-items flex gap-x-2">
        <ThemeSwitcher />
        <Link
          href={ticketsPath()}
          className={buttonVariants({ variant: "outline" })}
        >
          Tickets
        </Link>
      </div>
    </nav>
  )
}
