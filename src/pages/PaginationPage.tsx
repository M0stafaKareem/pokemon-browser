import { useSearchParams } from 'react-router'
import { PAGE_SIZE } from '../api/pokeapi'
import { usePokemonPage } from '../hooks/usePokemon'
import { PokemonGrid } from '../components/PokemonGrid'
import { PaginationControls } from '../components/PaginationControls'
import {
  PageSizeSelect,
} from '../components/PageSizeSelect'
import {
  parsePageSize,
  type PageSizeOption,
} from '../lib/pageSize'
import { QueryBoundary } from '../components/QueryBoundary'
import styles from './ListPage.module.css'

function buildListPath(page: number, pageSize: number): string {
  const params = new URLSearchParams()
  if (page > 1) params.set('page', String(page))
  if (pageSize !== PAGE_SIZE) params.set('pageSize', String(pageSize))
  const query = params.toString()
  return query ? `/pagination?${query}` : '/pagination'
}

function PaginationContent({ pageSize }: { pageSize: number }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawPage = Number(searchParams.get('page') ?? '1')
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1

  const { data } = usePokemonPage(page, pageSize)

  const handlePageChange = (nextPage: number) => {
    const params = new URLSearchParams()
    if (nextPage > 1) params.set('page', String(nextPage))
    if (pageSize !== PAGE_SIZE) params.set('pageSize', String(pageSize))
    setSearchParams(params)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PokemonGrid
        pokemon={data.cards}
        from={buildListPath(page, pageSize)}
      />
      <p className={styles.meta}>
        Page {page} of {data.totalPages} · {data.count} Pokémon · {pageSize} per
        page
      </p>
      <PaginationControls
        page={page}
        totalPages={data.totalPages}
        onPageChange={handlePageChange}
      />
    </>
  )
}

export function PaginationPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const pageSize = parsePageSize(searchParams.get('pageSize'), PAGE_SIZE)

  const handlePageSizeChange = (nextSize: PageSizeOption) => {
    const params = new URLSearchParams()
    if (nextSize !== PAGE_SIZE) params.set('pageSize', String(nextSize))
    setSearchParams(params)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <div className={styles.introText}>
          <h1 className={styles.title}>Pagination</h1>
          <p className={styles.subtitle}>
            Browse Pokémon with previous, next, and page numbers.
          </p>
        </div>
        <PageSizeSelect value={pageSize} onChange={handlePageSizeChange} />
      </div>
      <QueryBoundary>
        <PaginationContent key={pageSize} pageSize={pageSize} />
      </QueryBoundary>
    </section>
  )
}
