import { PAGE_SIZE } from '../api/pokeapi'

export const PAGE_SIZE_OPTIONS = [8, 12, 16, 24] as const

export type PageSizeOption = (typeof PAGE_SIZE_OPTIONS)[number]

export function parsePageSize(
  value: string | null,
  fallback: number = PAGE_SIZE,
): PageSizeOption {
  const parsed = Number(value)
  if (PAGE_SIZE_OPTIONS.includes(parsed as PageSizeOption)) {
    return parsed as PageSizeOption
  }
  return (
    PAGE_SIZE_OPTIONS.includes(fallback as PageSizeOption)
      ? fallback
      : PAGE_SIZE_OPTIONS[0]
  ) as PageSizeOption
}
