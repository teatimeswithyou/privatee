// export type SearchParams = {
//   search: string | string[] | undefined
//   sort: string | string[] | undefined
// }

// export type SearchParams = Record<string, string | string[] | undefined>
import {
  createSearchParamsCache,
  inferParserType,
  parseAsString,
} from "nuqs/server"

export const searchParser = parseAsString.withDefault("").withOptions({
  shallow: false,
  clearOnDefault: true,
})

export const sortParser = {
  sortKey: parseAsString.withDefault("createdAt"),
  sortValue: parseAsString.withDefault("desc"),
}

export const sortOptions = {
  shallow: false,
  clearOnDefault: true,
}

const params = {
  search: searchParser,
  ...sortParser,
}

export const searchParamsCache = createSearchParamsCache(params)

export type PromiseSearchParams = ReturnType<typeof searchParamsCache.parse>

export type ParsedSearchParams = inferParserType<typeof params>
