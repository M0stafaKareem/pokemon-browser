import { useEffect, useRef } from 'react'
import { flattenUniqueCards, usePokemonInfinite } from '../hooks/usePokemon'
import { usePageSize } from '../hooks/usePageSize'
import { PokemonGrid } from '../components/PokemonGrid'
import { PokeballSpinner } from '../components/PokeballSpinner'
import { PageSizeSelect } from '../components/PageSizeSelect'
import { buildModePath } from '../lib/pageSize'
import { QueryBoundary } from '../components/QueryBoundary'
import { ScrollToTopButton } from '../components/ScrollToTopButton'
import styles from './ListPage.module.css'

function InfiniteScrollContent({ pageSize }: { pageSize: number }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    usePokemonInfinite(pageSize, 'infinite-scroll')

  const sentinelRef = useRef<HTMLDivElement>(null)
  const fetchNextPageRef = useRef(fetchNextPage)
  const hasNextPageRef = useRef(hasNextPage)
  const isFetchingNextPageRef = useRef(isFetchingNextPage)

  const cards = flattenUniqueCards(data.pages)
  const total = data.pages[0]?.count ?? cards.length
  const animateEntrance = cards.length <= pageSize

  useEffect(() => {
    fetchNextPageRef.current = fetchNextPage
    hasNextPageRef.current = hasNextPage
    isFetchingNextPageRef.current = isFetchingNextPage
  })

  useEffect(() => {
    const node = sentinelRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (!entry?.isIntersecting) return
        if (!hasNextPageRef.current || isFetchingNextPageRef.current) return
        void fetchNextPageRef.current()
      },
      { rootMargin: '480px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <PokemonGrid
        pokemon={cards}
        from={buildModePath('/infinite-scroll', pageSize)}
        animateEntrance={animateEntrance}
      />
      <p className={styles.meta}>
        Showing {cards.length} of {total} Pokémon · {pageSize} per batch
        {!hasNextPage ? ' · End of list' : ''}
      </p>
      {hasNextPage ? (
        <div
          className={styles.loaderRegion}
          aria-busy={isFetchingNextPage}
          aria-live="polite"
        >
          <div
            className={
              isFetchingNextPage ? styles.loaderVisible : styles.loaderHidden
            }
          >
            <PokeballSpinner active={isFetchingNextPage} />
          </div>
        </div>
      ) : null}
      <div ref={sentinelRef} className={styles.sentinel} aria-hidden />
    </>
  )
}

export function InfiniteScrollPage() {
  const { pageSize, setPageSize } = usePageSize()

  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <div className={styles.introText}>
          <h1 className={styles.title}>Infinite Scroll</h1>
          <p className={styles.subtitle}>
            Keep scrolling — the next batch loads automatically when you near the
            bottom.
          </p>
        </div>
        <PageSizeSelect value={pageSize} onChange={setPageSize} />
      </div>
      <QueryBoundary>
        <InfiniteScrollContent key={pageSize} pageSize={pageSize} />
      </QueryBoundary>
      <ScrollToTopButton />
    </section>
  )
}
