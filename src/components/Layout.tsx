import { Link, NavLink, Outlet, useMatch } from 'react-router'
import styles from './Layout.module.css'

export function AppLayout() {
  const detailMatch = useMatch('/pokemon/:id')
  const showModeSwitcher = !detailMatch

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/pagination" className={styles.brand}>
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
              to="/pagination"
              className={({ isActive }) =>
                isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab
              }
            >
              Pagination
            </NavLink>
            <NavLink
              to="/load-more"
              className={({ isActive }) =>
                isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab
              }
            >
              Load More
            </NavLink>
            <NavLink
              to="/infinite-scroll"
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
