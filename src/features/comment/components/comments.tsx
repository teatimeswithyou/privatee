"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { CardCompact } from "@/components/card-compact"

import { getComments } from "../queries/get-comments"
import { CommentWithMetaData } from "../types"
import { CreateCommentForm } from "./comment-create-form"
import { CommentButtonDelete } from "./comment-delete-button"
import { CommentItem } from "./comment-item"

type CommentProps = {
  ticketId: string
  paginatedComments: {
    list: CommentWithMetaData[]
    metadata: { count: number; hasNextPage: boolean; cursor?: string }
  }
}

export const Comments = ({ ticketId, paginatedComments }: CommentProps) => {
  const [comments, setComments] = useState(paginatedComments.list)
  const [metadata, setMetadata] = useState(paginatedComments.metadata)

  const handleMore = async () => {
    const result = await getComments(ticketId, metadata.cursor)
    setComments((prev) => [...prev, ...result.list])
    setMetadata(result.metadata)
  }

  const handleDeleteComment = (id: string) => {
    setComments((comments) => comments.filter((comment) => comment.id !== id))
  }

  const handleCreateComment = (comment: CommentWithMetaData | undefined) => {
    if (!comment) {
      return null
    }
    setComments((comments) => [comment, ...comments])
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
      {metadata.hasNextPage ? (
        <div className="ml-8 flex flex-col justify-center">
          <Button variant="ghost" onClick={handleMore}>
            More
          </Button>
        </div>
      ) : null}
    </>
  )
}
