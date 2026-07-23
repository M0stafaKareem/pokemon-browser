import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { PAGE_SIZE } from '@/shared/api/pokeapi'
import {
  getStoredPageSize,
  parsePageSize,
  setStoredPageSize,
  type PageSizeOption,
} from '@/shared/lib/pageSize'

export function usePageSize() {
  const [searchParams, setSearchParams] = useSearchParams()
  const pageSize = parsePageSize(
    searchParams.get('pageSize'),
    getStoredPageSize(),
  )

  useEffect(() => {
    setStoredPageSize(pageSize)
  }, [pageSize])

  useEffect(() => {
    if (searchParams.has('pageSize')) return
    if (pageSize === PAGE_SIZE) return

    const params = new URLSearchParams(searchParams)
    params.set('pageSize', String(pageSize))
    setSearchParams(params, { replace: true })
  }, [pageSize, searchParams, setSearchParams])

  const setPageSize = (nextSize: PageSizeOption) => {
    setStoredPageSize(nextSize)
    const params = new URLSearchParams()
    if (nextSize !== PAGE_SIZE) params.set('pageSize', String(nextSize))
    setSearchParams(params)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return { pageSize, setPageSize }
}
