import { useTransition } from "react"

import { PaginatedData } from "@/types/pagination"

import { Button } from "./ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"

type PageAndSize = {
  page: number
  size: number
}

type PaginationProps = {
  pagination: PageAndSize
  onPagination: (pagination: PageAndSize) => void
  paginatedMetadata: PaginatedData<unknown>["metadata"]
}

export const Pagination = ({
  pagination,
  onPagination,
  paginatedMetadata: { count, hasNextPage },
}: PaginationProps) => {
  const startOffset = pagination.page * pagination.size + 1
  const endOffset = startOffset - 1 + pagination.size

  const actualEndOffset = Math.min(endOffset, count)

  const label = `${startOffset} - ${actualEndOffset} of ${count}`

  const [isPending, startTransition] = useTransition()

  const handleNextPage = () => {
    startTransition(() =>
      onPagination({
        ...pagination,
        page: pagination.page + 1,
      })
    )
  }

  const handlePreviousPage = () => {
    startTransition(() =>
      onPagination({
        ...pagination,
        page: pagination.page - 1,
      })
    )
  }

  const nextButton = (
    <Button
      variant="outline"
      size="sm"
      disabled={!hasNextPage || isPending}
      onClick={handleNextPage}
    >
      Next
    </Button>
  )

  const previousButton = (
    <Button
      variant="outline"
      size="sm"
      disabled={pagination.page < 1 || isPending}
      onClick={handlePreviousPage}
    >
      Previous
    </Button>
  )
  const handleChange = (size: string) => {
    onPagination({
      page: 0,
      size: Number(size),
    })
  }

  const sizeButton = (
    <Select
      defaultValue={pagination.size.toString()}
      onValueChange={handleChange}
    >
      <SelectTrigger className="h-[36px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="2">2</SelectItem>
        <SelectItem value="5">5</SelectItem>
        <SelectItem value="10">10</SelectItem>
        <SelectItem value="25">25</SelectItem>
        <SelectItem value="50">50</SelectItem>
        <SelectItem value="100">100</SelectItem>
      </SelectContent>
    </Select>
  )

  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="flex gap-x-2">
        {sizeButton}
        {previousButton}
        {nextButton}
      </div>
    </div>
  )
}
