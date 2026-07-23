import { flattenUniqueCards } from '@/shared/hooks/flattenUniqueCards'
import { usePageSize } from '@/shared/hooks/usePageSize'
import { buildModePath } from '@/shared/lib/pageSize'
import { PageSizeSelect } from '@/shared/ui/PageSizeSelect'
import { PokemonGrid } from '@/shared/ui/PokemonGrid'
import { QueryBoundary } from '@/shared/ui/QueryBoundary'
import styles from '@/shared/styles/ListPage.module.css'
import { LoadMoreButton } from './LoadMoreButton'
import { useLoadMorePokemon } from './useLoadMorePokemon'

function LoadMoreContent({ pageSize }: { pageSize: number }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useLoadMorePokemon(pageSize)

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
