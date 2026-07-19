import { useSearchParams } from 'react-router'
import { PAGE_SIZE } from '../api/pokeapi'
import { usePokemonPage } from '../hooks/usePokemon'
import { PokemonGrid } from '../components/PokemonGrid'
import { PaginationControls } from '../components/PaginationControls'
import { QueryBoundary } from '../components/QueryBoundary'
import styles from './ListPage.module.css'

function PaginationContent() {
  const [searchParams, setSearchParams] = useSearchParams()
  const rawPage = Number(searchParams.get('page') ?? '1')
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1

  const { data } = usePokemonPage(page, PAGE_SIZE)

  const handlePageChange = (nextPage: number) => {
    setSearchParams(nextPage === 1 ? {} : { page: String(nextPage) })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <PokemonGrid pokemon={data.cards} from="/pagination" />
      <p className={styles.meta}>
        Page {page} of {data.totalPages} · {data.count} Pokémon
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
  return (
    <section className={styles.section}>
      <div className={styles.intro}>
        <h1 className={styles.title}>Pagination</h1>
        <p className={styles.subtitle}>
          Browse Pokémon ten at a time with previous, next, and page numbers.
        </p>
      </div>
      <QueryBoundary>
        <PaginationContent />
      </QueryBoundary>
    </section>
  )
}
