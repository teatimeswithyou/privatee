import { Suspense } from "react"
import Link from "next/link"
import { Prisma } from "@prisma/client"
import clsx from "clsx"
import {
  LucideExternalLink,
  LucideMoreVertical,
  LucidePencil,
} from "lucide-react"

import { getAuth } from "@/features/auth/queries/get-auth"
import { isOwner } from "@/features/auth/utils/is-owner"
import { Comments } from "@/features/comment/components/comments"
import { CommentWithMetaData } from "@/features/comment/types"
import { toCurrencyFromCent } from "@/utils/currency"
import { ticketEditPath, ticketPath } from "@/paths"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

import { TICKET_ICONS } from "../constants"
import { TicketMoreMenu } from "./ticket-more-menu"

type TicketItemProps = {
  ticket: Prisma.TicketGetPayload<{
    include: {
      user: {
        select: {
          id: true
          username: true
        }
      }
    }
  }>
  isDetail?: boolean
  comments?: CommentWithMetaData[]
}

export const TicketItem = async ({
  ticket,
  isDetail,
  comments,
}: TicketItemProps) => {
  const { user } = await getAuth()
  const isTicketOwner = isOwner(user, ticket)
  const detailButton = (
    <Button variant="outline" asChild size="icon">
      <Link prefetch href={ticketPath(ticket.id)} className="text-sm">
        <LucideExternalLink className="h-4 w-4" />
      </Link>
    </Button>
  )

  const editButton = isTicketOwner && (
    <Button variant="outline" size="icon" asChild>
      <Link prefetch href={ticketEditPath(ticket.id)}>
        <LucidePencil className="h-4 w-4" />
      </Link>
    </Button>
  )

  const moreMenu = isTicketOwner && (
    <TicketMoreMenu
      trigger={
        <Button variant="outline" size="icon">
          <LucideMoreVertical className="h-4 w-4" />
        </Button>
      }
      ticket={ticket}
    />
  )

  return (
    <div
      className={clsx("flex w-full flex-col gap-y-4", {
        "max-w-[420px]": !isDetail,
        "max-w-[580px]": isDetail,
      })}
    >
      <div className="flex gap-x-2">
        <Card className="h-300 w-full">
          <CardHeader>
            <CardTitle className="flex gap-x-2">
              <span>{TICKET_ICONS[ticket.status]}</span>
              <span className="truncate">{ticket.title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <span className={clsx({ "line-clamp-3": !isDetail })}>
              {ticket.content}
            </span>
          </CardContent>
          <CardFooter className="flex justify-between">
            <p className="test-sm text-muted-foreground">
              {ticket.deadline} by {ticket.user.username}
            </p>
            <p className="test-sm text-muted-foreground">
              {toCurrencyFromCent(ticket.bounty)}
            </p>
          </CardFooter>
        </Card>
        <div className="flex flex-col gap-y-2">
          {isDetail ? (
            <>
              {editButton}
              {moreMenu}
            </>
          ) : (
            <>
              {detailButton}
              {editButton}
            </>
          )}
        </div>
      </div>
      {isDetail ? (
        <Suspense
          fallback={
            <div className="flex flex-col gap-y-4">
              <Skeleton className="h-[250px] w-full" />
              <Skeleton className="ml-8 h-[80px]" />
              <Skeleton className="ml-8 h-[80px]" />
            </div>
          }
        >
          <Comments ticketId={ticket.id} comments={comments} />
        </Suspense>
      ) : null}
    </div>
  )
}
