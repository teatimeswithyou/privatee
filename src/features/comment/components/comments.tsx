"use client"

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
    metadata: { count: number; hasNextPage: boolean }
  }
}

export const Comments = ({ ticketId, paginatedComments }: CommentProps) => {
  const comments = paginatedComments.list
  const moreComments = paginatedComments.metadata.hasNextPage

  const handleMore = async () => {
    const result = await getComments(ticketId)
    console.log("result: ", result)
  }

  return (
    <>
      <CardCompact
        title="Create Comment"
        description="A new comment will be created"
        content={<CreateCommentForm ticketId={ticketId} />}
      />
      <div className="ml-8 flex flex-col gap-y-2">
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            buttons={[
              ...(comment.isOwner
                ? [<CommentButtonDelete key="0" id={comment.id} />]
                : []),
            ]}
          />
        ))}
      </div>
      {moreComments ? (
        <div className="ml-8 flex flex-col justify-center">
          <Button variant="ghost" onClick={handleMore}>
            More
          </Button>
        </div>
      ) : null}
    </>
  )
}
