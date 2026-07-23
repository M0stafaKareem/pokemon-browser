import { flattenUniqueCards, usePokemonInfinite } from '../hooks/usePokemon'
import { usePageSize } from '../hooks/usePageSize'
import { PokemonGrid } from '../components/PokemonGrid'
import { LoadMoreButton } from '../components/LoadMoreButton'
import { PageSizeSelect } from '../components/PageSizeSelect'
import { buildModePath } from '../lib/pageSize'
import { QueryBoundary } from '../components/QueryBoundary'
import styles from './ListPage.module.css'

function LoadMoreContent({ pageSize }: { pageSize: number }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    usePokemonInfinite(pageSize, 'load-more')

  const cards = flattenUniqueCards(data.pages)
  const total = data.pages[0]?.count ?? cards.length

  return (
    <>
      <PokemonGrid
        pokemon={cards}
        from={buildModePath('/load-more', pageSize)}
      />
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
  const { pageSize, setPageSize } = usePageSize()

  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <div className={styles.introText}>
          <h1 className={styles.title}>Load More</h1>
          <p className={styles.subtitle}>
            Append the next batch of Pokémon without resetting the list.
          </p>
        </div>
        <PageSizeSelect value={pageSize} onChange={setPageSize} />
      </div>
      <QueryBoundary>
        <LoadMoreContent key={pageSize} pageSize={pageSize} />
      </QueryBoundary>
    </section>
  )
}
