import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query"

import { PaginatedData } from "@/types/pagination"

import { getComments } from "../../queries/get-comments"
import { CommentWithMetaData } from "../../types"

export const usePaginatedComments = (
  ticketId: string,
  paginatedComments: PaginatedData<CommentWithMetaData>
) => {
  const queryKey = ["comments", ticketId]

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      initialData: { pages: [paginatedComments], pageParams: [undefined] },
      queryKey: ["comments", ticketId],
      queryFn: ({ pageParam }) => getComments(ticketId, pageParam),
      initialPageParam: undefined as string | undefined,
      getNextPageParam: (lastPage) =>
        lastPage.metadata.hasNextPage ? lastPage.metadata.cursor : undefined,
    })

  const comments = data.pages.flatMap((page) => page.list) ?? []

  const queryClient = useQueryClient()

  return {
    comments,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    onCreateComment: () => queryClient.invalidateQueries({ queryKey }),
    onDeleteComment: () => queryClient.invalidateQueries({ queryKey }),
    onCreateAttachment: () => queryClient.invalidateQueries({ queryKey }),
    onDeleteAttachment: () => queryClient.invalidateQueries({ queryKey }),
  }
}
