import { useEffect, useRef } from 'react'
import { PAGE_SIZE } from '../api/pokeapi'
import { flattenUniqueCards, usePokemonInfinite } from '../hooks/usePokemon'
import { PokemonGrid } from '../components/PokemonGrid'
import { PokeballSpinner } from '../components/PokeballSpinner'
import { QueryBoundary } from '../components/QueryBoundary'
import { ScrollToTopButton } from '../components/ScrollToTopButton'
import styles from './ListPage.module.css'

function InfiniteScrollContent() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    usePokemonInfinite(PAGE_SIZE, 'infinite-scroll')

  const sentinelRef = useRef<HTMLDivElement>(null)
  const cards = flattenUniqueCards(data.pages)
  const total = data.pages[0]?.count ?? cards.length

  useEffect(() => {
    const node = sentinelRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (!entry?.isIntersecting) return
        if (!hasNextPage || isFetchingNextPage) return
        void fetchNextPage()
      },
      { rootMargin: '240px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetchingNextPage])

  return (
    <>
      <PokemonGrid pokemon={cards} from="/infinite-scroll" />
      <p className={styles.meta}>
        Showing {cards.length} of {total} Pokémon
        {!hasNextPage ? ' · End of list' : ''}
      </p>
      {isFetchingNextPage ? <PokeballSpinner /> : null}
      <div ref={sentinelRef} className={styles.sentinel} aria-hidden />
    </>
  )
}

export function InfiniteScrollPage() {
  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <h1 className={styles.title}>Infinite Scroll</h1>
        <p className={styles.subtitle}>
          Keep scrolling — the next batch loads automatically when you near the
          bottom.
        </p>
      </div>
      <QueryBoundary>
        <InfiniteScrollContent />
      </QueryBoundary>
      <ScrollToTopButton />
    </section>
  )
}
