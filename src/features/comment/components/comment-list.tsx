import { AttachmentDeleteButton } from "@/features/attachments/components/attachment-delete-button"
import { AttachmentList } from "@/features/attachments/components/attachment-list"

import { CommentWithMetaData } from "../types"
import { CommentDeleteButton } from "./comment-delete-button"
import { CommentItem } from "./comment-item"

type CommentListProps = {
  comments: CommentWithMetaData[]
  onDeleteComment: (id: string) => void
  onDeleteAttachment?: (id: string) => void
}

export const CommentList = ({
  comments,
  onDeleteComment,
  onDeleteAttachment,
}: CommentListProps) => {
  return (
    <>
      {comments.map((comment) => {
        const commentDeleteButton = (
          <CommentDeleteButton
            onDeleteComment={onDeleteComment}
            key="1"
            id={comment.id}
          />
        )

        const buttons = [...(comment.isOwner ? [commentDeleteButton] : [])]

        const sections = []

        if (comment.attachments.length) {
          sections.push({
            label: "Attachments",
            content: (
              <AttachmentList
                attachments={comment.attachments}
                buttons={(attachmentId) => [
                  ...(comment.isOwner
                    ? [
                        <AttachmentDeleteButton
                          onDeleteAttachment={onDeleteAttachment}
                          key="0"
                          id={attachmentId}
                        />,
                      ]
                    : []),
                ]}
              />
            ),
          })
        }

        return (
          <CommentItem
            key={comment.id}
            comment={comment}
            buttons={buttons}
            sections={sections}
          />
        )
      })}
    </>
  )
}
