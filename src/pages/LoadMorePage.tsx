import { PAGE_SIZE } from '../api/pokeapi'
import { flattenUniqueCards, usePokemonInfinite } from '../hooks/usePokemon'
import { PokemonGrid } from '../components/PokemonGrid'
import { LoadMoreButton } from '../components/LoadMoreButton'
import { QueryBoundary } from '../components/QueryBoundary'
import styles from './ListPage.module.css'

function LoadMoreContent() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    usePokemonInfinite(PAGE_SIZE)

  const cards = flattenUniqueCards(data.pages)
  const total = data.pages[0]?.count ?? cards.length

  return (
    <>
      <PokemonGrid pokemon={cards} from="/load-more" />
      <p className={styles.meta}>
        Showing {cards.length} of {total} Pokémon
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
  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <h1 className={styles.title}>Load More</h1>
        <p className={styles.subtitle}>
          Append the next batch of Pokémon without resetting the list.
        </p>
      </div>
      <QueryBoundary>
        <LoadMoreContent />
      </QueryBoundary>
    </section>
  )
}
