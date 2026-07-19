import { Link, NavLink, Outlet } from 'react-router'
import styles from './Layout.module.css'

export function AppLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link to="/pagination" className={styles.brand}>
          <span className={styles.brandName}>Pokédex</span>
          <p className={styles.tagline}>
            Browse every Pokémon with pagination, load-more, or infinite
            scroll.
          </p>
        </Link>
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
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
