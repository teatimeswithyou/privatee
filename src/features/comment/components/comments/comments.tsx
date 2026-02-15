"use client"

import { useEffect } from "react"
import { useInView } from "react-intersection-observer"

import { PaginatedData } from "@/types/pagination"
import { CardCompact } from "@/components/card-compact"

import { CommentWithMetaData } from "../../types"
import { CreateCommentForm } from "../comment-create-form"
import { CommentList } from "../comment-list"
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
    onCreateAttachment,
    onDeleteAttachment,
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
        <CommentList
          comments={comments}
          onDeleteComment={onDeleteComment}
          onCreateAttachment={onCreateAttachment}
          onDeleteAttachment={onDeleteAttachment}
        />
      </div>

      <div ref={ref}>
        {!hasNextPage && (
          <p className="text-right text-sm italic">No more comments</p>
        )}
      </div>
    </>
  )
}
