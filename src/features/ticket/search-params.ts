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

const params = {
  search: parseAsString.withDefault(""),
  sort: parseAsString.withDefault("newest"),
}

export const searchParamsCache = createSearchParamsCache(params)

export type PromiseSearchParams = ReturnType<typeof searchParamsCache.parse>

export type ParsedSearchParams = inferParserType<typeof params>
