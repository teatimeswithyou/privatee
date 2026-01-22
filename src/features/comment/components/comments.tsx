import { CardCompact } from "@/components/card-compact"
import { getComments } from "../queries/get-comments"
import { CreateCommentForm } from "./comment-create-form"
import { CommentItem } from "./comment-item"

type CommentProps = {
  ticketId: string
}

export const Comments = async ({ ticketId }: CommentProps) => {
  const comments = await getComments(ticketId)

  return (
    <>
      <CardCompact
        title="Create Comment"
        description="A new comment will be created"
        content={<CreateCommentForm ticketId={ticketId} />}
      />
      <div className="ml-8 flex flex-col gap-y-2">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </>
  )
}
