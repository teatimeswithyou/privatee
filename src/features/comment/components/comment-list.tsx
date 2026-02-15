import { AttachmentCreateButton } from "@/features/attachments/components/attachment-create-button"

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
        const attachmentCreateButton = (
          <AttachmentCreateButton
            key="0"
            entityId={comment.id}
            entity="COMMENT"
          />
        )

        const commentDeleteButton = (
          <CommentDeleteButton
            onDeleteComment={onDeleteComment}
            key="1"
            id={comment.id}
          />
        )

        const buttons = [
          ...(comment.isOwner
            ? [attachmentCreateButton, commentDeleteButton]
            : []),
        ]

        return (
          <CommentItem key={comment.id} comment={comment} buttons={buttons} />
        )
      })}
    </>
  )
}
