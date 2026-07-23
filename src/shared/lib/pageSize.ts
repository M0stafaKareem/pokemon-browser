import { PAGE_SIZE } from '@/shared/api/pokeapi'

export const PAGE_SIZE_OPTIONS = [8, 12, 16, 24] as const

export type PageSizeOption = (typeof PAGE_SIZE_OPTIONS)[number]

const STORAGE_KEY = 'pokemon-browser:pageSize'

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

export function getStoredPageSize(): PageSizeOption {
  try {
    return parsePageSize(window.localStorage.getItem(STORAGE_KEY), PAGE_SIZE)
  } catch {
    return parsePageSize(null, PAGE_SIZE)
  }
}

export function setStoredPageSize(pageSize: PageSizeOption): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(pageSize))
  } catch {
    // Ignore quota / private-mode failures.
  }
}

export function buildModePath(pathname: string, pageSize: number): string {
  if (pageSize === PAGE_SIZE) return pathname
  return `${pathname}?pageSize=${pageSize}`
}
