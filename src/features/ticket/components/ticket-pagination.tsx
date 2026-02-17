"use client"

import { useEffect, useRef } from "react"
import { useQueryState, useQueryStates } from "nuqs"

import { PaginatedData } from "@/types/pagination"
import { Pagination } from "@/components/pagination/pagination"

import {
  paginationOptions,
  paginationParser,
  searchParser,
} from "../search-params"
import { TicketWithMetadata } from "../types"

type TicketPaginationProps = {
  paginatedTicketMetadata: PaginatedData<TicketWithMetadata>["metadata"]
}

export const TicketPagination = ({
  paginatedTicketMetadata,
}: TicketPaginationProps) => {
  const [pagination, setPagination] = useQueryStates(
    paginationParser,
    paginationOptions
  )

  const [search] = useQueryState("search", searchParser)

  const prevSearch = useRef(search)

  useEffect(() => {
    if (search == prevSearch.current) return
    prevSearch.current = search

    setPagination({ ...pagination, page: 0 })
  }, [pagination, search, setPagination])

  return (
    <Pagination
      pagination={pagination}
      paginatedMetadata={paginatedTicketMetadata}
      onPagination={setPagination}
    />
  )
}
