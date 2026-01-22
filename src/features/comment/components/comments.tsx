import { getComments } from "../queries/get-comments"
import { CommentItem } from "./comment-item"

type CommentProps = {
  ticketId: string
}

export const Comments = async ({ ticketId }: CommentProps) => {
  const comments = await getComments(ticketId)

  return (
    <div className="ml-8 flex flex-col gap-y-2">
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} />
      ))}
    </div>
  )
}
