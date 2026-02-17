"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"

import { useAuth } from "@/features/auth/hooks/use-auth"
import { cn } from "@/lib/utils"
import { getActivePath } from "@/utils/get-active-path"
import { pricingPath, signInPath, signUpPath } from "@/paths"

import { navItems } from "../constants"
import { SidebarItem } from "./sidebar-item"

export const SideBar = () => {
  const { isFetched, user } = useAuth()
  const pathName = usePathname()

  const { activeIndex } = getActivePath(
    pathName,
    navItems.map((item) => item.href),
    [signInPath(), signUpPath(), pricingPath()]
  )

  const [isTransition, setTransition] = useState(false)
  const [isOpen, setOpen] = useState(false)

  const handleToggle = (open: boolean) => () => {
    setTransition(true)
    setOpen(open)
    setTimeout(() => setTransition(false), 300)
  }

  if (!user || !isFetched) {
    return <div className="w-[78px] bg-secondary/20" />
  }

  return (
    <nav
      className={cn(
        "animate-sidebar-from-left",
        "h-screen border-r pt-24",
        isTransition && "duration-200",
        isOpen ? "w-[78px] md:w-60" : "w-[78px]"
      )}
      onMouseEnter={handleToggle(true)}
      onMouseLeave={handleToggle(false)}
    >
      <div className="px-3 py-4">
        <nav className="space-y-2">
          {navItems.map((navItem, idx) => (
            <SidebarItem
              key={navItem.title}
              isActive={activeIndex === idx}
              isOpen={isOpen}
              navItem={navItem}
            />
          ))}
        </nav>
      </div>
    </nav>
  )
}
