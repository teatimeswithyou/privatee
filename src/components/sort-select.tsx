"use client"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"

export type SortSelectOption = {
  sortValue: string
  sortKey: string
  label: string
}

type SortObject = {
  sortKey: string
  sortValue: string
}

export type SortSelectProps = {
  options: SortSelectOption[]
  value: SortObject
  onChange: (sort: SortObject) => void
}

export const SortSelect = ({ options, value, onChange }: SortSelectProps) => {
  const handleSort = (compositeKey: string) => {
    const [sortKey, sortValue] = compositeKey.split("_")

    onChange({
      sortKey,
      sortValue,
    })
  }

  return (
    <Select
      onValueChange={handleSort}
      defaultValue={value.sortKey + "_" + value.sortValue}
    >
      <SelectTrigger className="w-full max-w-[420px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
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
