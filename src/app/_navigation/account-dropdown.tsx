import Link from "next/link"
import { User as AuthUser } from "lucia"
import { LucideGem, LucideLogOut, LucideUser } from "lucide-react"

import { signOut } from "@/features/auth/actions/sign-out"
import { accountPasswordPath, accountProfilePath, pricingPath } from "@/paths"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type AccountDropdownProps = {
  user: AuthUser
}

export const AccountDropdown = ({ user }: AccountDropdownProps) => {
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="cursor-pointer">
            <AvatarFallback>{user.username[0].toUpperCase()}</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>My account</DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem asChild>
            <Link className="cursor-pointer" href={accountProfilePath()}>
              <LucideUser className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link className="cursor-pointer" href={accountPasswordPath()}>
              <LucideUser className="mr-2 h-4 w-4" />
              <span>Password</span>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem asChild>
            <Link className="cursor-pointer" href={pricingPath()}>
              <LucideGem className="mr-2 h-4 w-4" />
              <span>Pricing</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />

          <DropdownMenuItem asChild>
            <form action={signOut}>
              <LucideLogOut className="h-4 w-4" />
              <button type="submit">Sign out</button>
            </form>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
