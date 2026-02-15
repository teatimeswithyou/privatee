"use client"

import { useCallback, useEffect } from "react"
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query"
import { useInView } from "react-intersection-observer"

import { PaginatedData } from "@/types/pagination"
import { CardCompact } from "@/components/card-compact"

import { getComments } from "../../queries/get-comments"
import { CommentWithMetaData } from "../../types"
import { CreateCommentForm } from "../comment-create-form"
import { CommentButtonDelete } from "../comment-delete-button"
import { CommentItem } from "../comment-item"

type CommentProps = {
  ticketId: string
  paginatedComments: PaginatedData<CommentWithMetaData>
}

export const Comments = ({ ticketId, paginatedComments }: CommentProps) => {
  const queryKey = ["comments", ticketId]

  const { ref, inView } = useInView()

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

  const handleMore = useCallback(() => {
    fetchNextPage()
  }, [fetchNextPage])

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      handleMore()
    }
  }, [inView, hasNextPage, isFetchingNextPage, handleMore])

  const queryClient = useQueryClient()

  const handleDeleteComment = () => {
    queryClient.invalidateQueries({ queryKey })
  }

  const handleCreateComment = () => {
    queryClient.invalidateQueries({ queryKey })
  }

  return (
    <>
      <CardCompact
        title="Create Comment"
        description="A new comment will be created"
        content={
          <CreateCommentForm
            onCommentCreate={handleCreateComment}
            ticketId={ticketId}
          />
        }
      />
      <div className="ml-8 flex flex-col gap-y-2">
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            buttons={[
              ...(comment.isOwner
                ? [
                    <CommentButtonDelete
                      onDeleteComment={handleDeleteComment}
                      key="0"
                      id={comment.id}
                    />,
                  ]
                : []),
            ]}
          />
        ))}
      </div>
      <div ref={ref}>
        {!hasNextPage && (
          <p className="text-right text-sm italic">No more comments</p>
        )}
      </div>
    </>
  )
}
