"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { accountPasswordPath, accountProfilePath } from "@/paths"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const AccountTabs = () => {
  const pathName = usePathname()
  return (
    <Tabs defaultValue={pathName.split("/").at(-1)}>
      <TabsList>
        <TabsTrigger value="profile" asChild>
          <Link href={accountProfilePath()}>Profile</Link>
        </TabsTrigger>
        <TabsTrigger value="password" asChild>
          <Link href={accountPasswordPath()}>Password</Link>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
