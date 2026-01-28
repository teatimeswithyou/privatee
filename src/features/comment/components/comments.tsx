"use client"

import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query"

import { PaginatedData } from "@/types/pagination"
import { Button } from "@/components/ui/button"
import { CardCompact } from "@/components/card-compact"

import { getComments } from "../queries/get-comments"
import { CommentWithMetaData } from "../types"
import { CreateCommentForm } from "./comment-create-form"
import { CommentButtonDelete } from "./comment-delete-button"
import { CommentItem } from "./comment-item"

type CommentProps = {
  ticketId: string
  paginatedComments: PaginatedData<CommentWithMetaData>
}

export const Comments = ({ ticketId, paginatedComments }: CommentProps) => {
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

  const handleMore = () => {
    fetchNextPage()
  }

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
      {hasNextPage ? (
        <div className="ml-8 flex flex-col justify-center">
          <Button
            variant="ghost"
            onClick={handleMore}
            disabled={isFetchingNextPage}
          >
            More
          </Button>
        </div>
      ) : null}
    </>
  )
}
