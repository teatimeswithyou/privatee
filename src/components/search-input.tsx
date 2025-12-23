"use client"

import { ChangeEvent } from "react"
import { useDebouncedCallback } from "use-debounce"

import { Input } from "./ui/input"

type SearchInputProps = {
  placeholder: string
  value: string
  onChange: (value: string) => void
}

export const SearchInput = ({
  placeholder,
  value,
  onChange,
}: SearchInputProps) => {
  const handleSearch = useDebouncedCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      onChange(event.target.value)
    },
    250
  )

  return (
    <Input
      defaultValue={value}
      placeholder={placeholder}
      onChange={handleSearch}
    />
  )
}
