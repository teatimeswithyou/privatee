"use client"

import { useQueryStates } from "nuqs"

import { sortOptions, sortParser } from "@/features/ticket/search-params"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"

type Option = {
  sortValue: string
  sortKey: string

  label: string
}

type SortSelectProps = {
  defaultValue: string
  options: Option[]
}

export const SortSelect = ({ options }: SortSelectProps) => {
  const [sort, setSort] = useQueryStates(sortParser, sortOptions)

  const handleSort = (compositeKey: string) => {
    const [sortKey, sortValue] = compositeKey.split("_")

    setSort({
      sortKey,
      sortValue,
    })
  }

  return (
    <Select
      onValueChange={handleSort}
      defaultValue={sort.sortKey + "_" + sort.sortValue}
    >
      <SelectTrigger className="w-full max-w-[420px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {/* <SelectLabel>Sorting</SelectLabel> */}
          {options.map((opt) => (
            <SelectItem
              key={opt.sortKey + opt.sortValue}
              value={opt.sortKey + "_" + opt.sortValue}
            >
              {opt.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
