"use client"

import { useEffect } from "react"
import { useInView } from "react-intersection-observer"

import { PaginatedData } from "@/types/pagination"
import { CardCompact } from "@/components/card-compact"

import { CommentWithMetaData } from "../../types"
import { CreateCommentForm } from "../comment-create-form"
import { CommentButtonDelete } from "../comment-delete-button"
import { CommentItem } from "../comment-item"
import { usePaginatedComments } from "./use-paginated-comments"

type CommentProps = {
  ticketId: string
  paginatedComments: PaginatedData<CommentWithMetaData>
}

export const Comments = ({ ticketId, paginatedComments }: CommentProps) => {
  const {
    comments,
    hasNextPage,
    isFetchingNextPage,
    onDeleteComment,
    onCreateComment,
    fetchNextPage,
  } = usePaginatedComments(ticketId, paginatedComments)
  const { ref, inView } = useInView()

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage()
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage])

  return (
    <>
      <CardCompact
        title="Create Comment"
        description="A new comment will be created"
        content={
          <CreateCommentForm
            onCommentCreate={onCreateComment}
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
                      onDeleteComment={onDeleteComment}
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
