import { Button } from "./ui/button"

type PageAndSize = {
  page: number
  size: number
}

type PaginationProps = {
  pagination: PageAndSize
  onPagination: (pagination: PageAndSize) => void
  paginatedMetadata: {
    count: number
    hasNextPage: boolean
  }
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

  const handleNextPage = () => {
    onPagination({
      ...pagination,
      page: pagination.page + 1,
    })
  }

  const handlePreviousPage = () => {
    onPagination({
      ...pagination,
      page: pagination.page - 1,
    })
  }

  const nextButton = (
    <Button
      variant="outline"
      size="sm"
      disabled={!hasNextPage}
      onClick={handleNextPage}
    >
      Next
    </Button>
  )

  const previousButton = (
    <Button
      variant="outline"
      size="sm"
      disabled={pagination.page < 1}
      onClick={handlePreviousPage}
    >
      Previous
    </Button>
  )

  return (
    <div className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="flex gap-x-2">
        {previousButton}
        {nextButton}
      </div>
    </div>
  )
}
