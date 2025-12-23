import { closest } from "fastest-levenshtein"

export const getActivePath = (
  path: string,
  paths: string[],
  ignorePaths?: string[]
) => {
  // returns unexisted index, so we dont collect as active item index
  const closestPath = closest(path, paths.concat(ignorePaths || []))
  const index = paths.indexOf(closestPath)

  return { active: closestPath, activeIndex: index }
}
