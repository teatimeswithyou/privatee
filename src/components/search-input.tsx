"use client"

import { ChangeEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useDebouncedCallback } from "use-debounce"

import "next/router"

import { Input } from "./ui/input"

type SearchInputProps = {
  placeholder: string
}

export const SearchInput = ({ placeholder }: SearchInputProps) => {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const { replace } = useRouter()

  const defaultValue = searchParams.get("search") || ""

  const handleSearch = useDebouncedCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value

      const params = new URLSearchParams(searchParams)

      if (value) {
        params.set("search", value)
      } else {
        params.delete("search")
      }

      replace(`${pathname}?${params.toString()}`, {
        scroll: false,
      })
    },
    250
  )

  return (
    <Input
      placeholder={placeholder}
      defaultValue={defaultValue}
      onChange={handleSearch}
    />
  )
}
