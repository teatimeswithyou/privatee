import { getAuth } from "@/features/auth/queries/get-auth"
import { CardCompact } from "@/components/card-compact"

import { CommentWithMetaData } from "../types"
import { CreateCommentForm } from "./comment-create-form"
import { CommentButtonDelete } from "./comment-delete-button"
import { CommentItem } from "./comment-item"

type CommentProps = {
  ticketId: string
  comments?: CommentWithMetaData[]
}

export const Comments = async ({ ticketId, comments = [] }: CommentProps) => {
  const { user } = await getAuth()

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
              ...(user?.id === comment.userId
                ? [<CommentButtonDelete key="0" id={comment.id} />]
                : []),
            ]}
          />
        ))}
      </div>
    </>
  )
}
