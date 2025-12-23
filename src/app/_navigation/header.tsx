"use client"

import Link from "next/link"
import { LucideKanban } from "lucide-react"

import { useAuth } from "@/features/auth/hooks/use-auth"
import { homePath, signInPath, signUpPath } from "@/paths"

import { ThemeSwitcher } from "../../components/theme/theme-switcher"
import { buttonVariants } from "../../components/ui/button"
import { AccountDropdown } from "./account-dropdown"

export const Header = () => {
  const { isFetched, user } = useAuth()

  if (!isFetched) {
    return null
  }

  const navItems = user ? (
    <AccountDropdown user={user} />
  ) : (
    <>
      <Link
        href={signInPath()}
        className={buttonVariants({ variant: "outline" })}
      >
        Sign In
      </Link>
      <Link
        href={signUpPath()}
        className={buttonVariants({ variant: "default" })}
      >
        Sign Up
      </Link>
    </>
  )

  return (
    <nav className="supports-backdrop-blur:bg-background/60 fixed left-0 right-0 top-0 z-20 flex w-full animate-header-from-top justify-between border-b bg-background/95 px-5 py-2.5 backdrop-blur">
      <div className="align-items flex gap-x-2">
        <Link
          href={homePath()}
          className={buttonVariants({ variant: "ghost" })}
        >
          <LucideKanban strokeWidth={4} />
          <h1 className="text-lg font-semibold">Ticky</h1>
        </Link>
      </div>

      <div className="align-items flex gap-x-2">
        <ThemeSwitcher />
        {navItems}
      </div>
    </nav>
  )
}
