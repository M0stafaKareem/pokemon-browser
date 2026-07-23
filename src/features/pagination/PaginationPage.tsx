import { useSearchParams } from 'react-router'
import { PAGE_SIZE } from '@/shared/api/pokeapi'
import { usePageSize } from '@/shared/hooks/usePageSize'
import { PageSizeSelect } from '@/shared/ui/PageSizeSelect'
import { PokemonGrid } from '@/shared/ui/PokemonGrid'
import { QueryBoundary } from '@/shared/ui/QueryBoundary'
import styles from '@/shared/styles/ListPage.module.css'
import { PaginationControls } from './PaginationControls'
import { usePokemonPage } from './usePokemonPage'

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
  const { pageSize, setPageSize } = usePageSize()

  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <div className={styles.introText}>
          <h1 className={styles.title}>Pagination</h1>
          <p className={styles.subtitle}>
            Browse Pokémon with previous, next, and page numbers.
          </p>
        </div>
        <PageSizeSelect value={pageSize} onChange={setPageSize} />
      </div>
      <QueryBoundary>
        <PaginationContent key={pageSize} pageSize={pageSize} />
      </QueryBoundary>
    </section>
  )
}
