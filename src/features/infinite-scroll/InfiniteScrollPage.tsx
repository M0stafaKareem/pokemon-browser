import { useEffect, useRef } from 'react'
import { flattenUniqueCards } from '@/shared/hooks/flattenUniqueCards'
import { usePageSize } from '@/shared/hooks/usePageSize'
import { buildModePath } from '@/shared/lib/pageSize'
import { PageSizeSelect } from '@/shared/ui/PageSizeSelect'
import { PokemonGrid } from '@/shared/ui/PokemonGrid'
import { QueryBoundary } from '@/shared/ui/QueryBoundary'
import styles from '@/shared/styles/ListPage.module.css'
import { PokeballSpinner } from './PokeballSpinner'
import { ScrollToTopButton } from './ScrollToTopButton'
import { useInfiniteScrollPokemon } from './useInfiniteScrollPokemon'

/** Prefetch distance — keep in sync with the fill-viewport check below. */
const ROOT_MARGIN_PX = 480

function InfiniteScrollContent({ pageSize }: { pageSize: number }) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteScrollPokemon(pageSize)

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
      { rootMargin: `${ROOT_MARGIN_PX}px 0px` },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Small batches often never push the sentinel out of view, so the observer
  // won't fire again after the first load. Keep fetching until it leaves the
  // prefetch range (or the list ends).
  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return

    const node = sentinelRef.current
    if (!node) return

    const top = node.getBoundingClientRect().top
    if (top <= window.innerHeight + ROOT_MARGIN_PX) {
      void fetchNextPage()
    }
  }, [cards.length, fetchNextPage, hasNextPage, isFetchingNextPage])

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
