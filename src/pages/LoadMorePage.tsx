import { useSearchParams } from 'react-router'
import { PAGE_SIZE } from '../api/pokeapi'
import { flattenUniqueCards, usePokemonInfinite } from '../hooks/usePokemon'
import { PokemonGrid } from '../components/PokemonGrid'
import { LoadMoreButton } from '../components/LoadMoreButton'
import {
  PageSizeSelect,
} from '../components/PageSizeSelect'
import {
  parsePageSize,
  type PageSizeOption,
} from '../lib/pageSize'
import { QueryBoundary } from '../components/QueryBoundary'
import styles from './ListPage.module.css'

function buildListPath(pageSize: number): string {
  if (pageSize === PAGE_SIZE) return '/load-more'
  return `/load-more?pageSize=${pageSize}`
}

function LoadMoreContent({ pageSize }: { pageSize: number }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    usePokemonInfinite(pageSize, 'load-more')

  const cards = flattenUniqueCards(data.pages)
  const total = data.pages[0]?.count ?? cards.length

  return (
    <>
      <PokemonGrid pokemon={cards} from={buildListPath(pageSize)} />
      <p className={styles.meta}>
        Showing {cards.length} of {total} Pokémon · {pageSize} per batch
      </p>
      <LoadMoreButton
        onClick={() => {
          void fetchNextPage()
        }}
        hasMore={Boolean(hasNextPage)}
        isLoading={isFetchingNextPage}
      />
    </>
  )
}

export function LoadMorePage() {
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
          <h1 className={styles.title}>Load More</h1>
          <p className={styles.subtitle}>
            Append the next batch of Pokémon without resetting the list.
          </p>
        </div>
        <PageSizeSelect value={pageSize} onChange={handlePageSizeChange} />
      </div>
      <QueryBoundary>
        <LoadMoreContent key={pageSize} pageSize={pageSize} />
      </QueryBoundary>
    </section>
  )
}
