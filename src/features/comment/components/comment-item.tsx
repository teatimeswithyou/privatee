import { ReactNode } from "react"
import { format } from "date-fns"

import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Content } from "@/components/content"

import { CommentWithMetaData } from "../types"

type CommentItemProps = {
  comment: CommentWithMetaData
  buttons: ReactNode[]
  sections: { label: string; content: ReactNode }[]
}

export const CommentItem = ({
  comment,
  sections,
  buttons,
}: CommentItemProps) => {
  return (
    <div className="flex gap-x-2">
      <Card className="flex flex-1 flex-col gap-y-1 p-4">
        <div className="flex justify-between">
          <p className="text-sm text-muted-foreground">
            {comment.user?.username ?? "Deleted User"}
          </p>
          <p className="text-sm text-muted-foreground">
            {format(comment.createdAt, "yyyy-MM-dd, HH:mm")}
          </p>
        </div>
        <Content>{comment.content}</Content>

        {sections.map((section) => (
          <div key={section.label} className="mt-2 space-y-2">
            <Separator />
            <h4 className="text-sm text-muted-foreground">{section.label}</h4>

            <div>{section.content}</div>
          </div>
        ))}
      </Card>
      <div className="flex flex-col gap-y-1">{buttons}</div>
    </div>
  )
}
