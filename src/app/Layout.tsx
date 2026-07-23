import { Link, NavLink, Outlet, useMatch, useSearchParams } from 'react-router'
import {
  buildModePath,
  getStoredPageSize,
  parsePageSize,
} from '@/shared/lib/pageSize'
import styles from './Layout.module.css'

export function AppLayout() {
  const detailMatch = useMatch('/pokemon/:id')
  const showModeSwitcher = !detailMatch
  const [searchParams] = useSearchParams()
  const pageSize = parsePageSize(
    searchParams.get('pageSize'),
    getStoredPageSize(),
  )

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to={buildModePath('/pagination', pageSize)} className={styles.brand}>
          <span className={styles.brandName}>Pokédex</span>
          {showModeSwitcher ? (
            <p className={styles.tagline}>
              Browse every Pokémon with pagination, load-more, or infinite
              scroll.
            </p>
          ) : null}
        </Link>
        {showModeSwitcher ? (
          <nav className={styles.nav} aria-label="List modes">
            <NavLink
              to={buildModePath('/pagination', pageSize)}
              className={({ isActive }) =>
                isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab
              }
            >
              Pagination
            </NavLink>
            <NavLink
              to={buildModePath('/load-more', pageSize)}
              className={({ isActive }) =>
                isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab
              }
            >
              Load More
            </NavLink>
            <NavLink
              to={buildModePath('/infinite-scroll', pageSize)}
              className={({ isActive }) =>
                isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab
              }
            >
              Infinite Scroll
            </NavLink>
          </nav>
        ) : null}
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
