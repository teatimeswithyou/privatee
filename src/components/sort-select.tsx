"use client"

import { useQueryState } from "nuqs"

import { sortParser } from "@/features/ticket/search-params"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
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

export const SortSelect = ({ options }: SortSelectProps) => {
  const [sort, setSort] = useQueryState("sort", sortParser)

  const handleSort = (value: string) => {
    setSort(value)
  }

  return (
    <Select onValueChange={handleSort} defaultValue={sort}>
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
