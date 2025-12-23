"use client"

import { ChangeEvent } from "react"
import { useQueryState } from "nuqs"
import { useDebouncedCallback } from "use-debounce"

import { searchParser } from "@/features/ticket/search-params"

import { Input } from "./ui/input"

type SearchInputProps = {
  placeholder: string
}

export const SearchInput = ({ placeholder }: SearchInputProps) => {
  const [search, setSearch] = useQueryState("search", searchParser)

  const handleSearch = useDebouncedCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSearch(event.target.value)
    },
    250
  )

  return (
    <Input
      defaultValue={search}
      placeholder={placeholder}
      onChange={handleSearch}
    />
  )
}
