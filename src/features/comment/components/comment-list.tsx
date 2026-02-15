import { CommentWithMetaData } from "../types"
import { CommentDeleteButton } from "./comment-delete-button"
import { CommentItem } from "./comment-item"

type CommentListProps = {
  comments: CommentWithMetaData[]
  onDeleteComment: (id: string) => void
}

export const CommentList = ({
  comments,
  onDeleteComment,
}: CommentListProps) => {
  return (
    <>
      {comments.map((comment) => {
        const commentDeleteButton = (
          <CommentDeleteButton
            onDeleteComment={onDeleteComment}
            key="0"
            id={comment.id}
          />
        )

        const buttons = [...(comment.isOwner ? [commentDeleteButton] : [])]

        return (
          <CommentItem key={comment.id} comment={comment} buttons={buttons} />
        )
      })}
    </>
  )
}
