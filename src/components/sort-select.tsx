"use client"

import { ChangeEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select"

type Option = {
  label: string
  value: string
}

type SortSelectProps = {
  defaultValue: string
  options: Option[]
}

export const SortSelect = ({ defaultValue, options }: SortSelectProps) => {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const { replace } = useRouter()

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams)

    if (value === defaultValue) {
      params.delete("sort")
    } else if (value) {
      params.set("sort", value)
    } else {
      params.delete("sort")
    }

    replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    })
  }

  return (
    <Select
      onValueChange={handleSort}
      defaultValue={searchParams.get("sort")?.toString() ?? defaultValue}
    >
      <SelectTrigger className="w-full max-w-[420px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {/* <SelectLabel>Sorting</SelectLabel> */}
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
