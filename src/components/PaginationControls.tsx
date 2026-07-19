import styles from './PaginationControls.module.css'

function buildPageList(current: number, total: number): (number | '…')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages = new Set<number>()
  pages.add(1)
  pages.add(total)
  for (let i = current - 1; i <= current + 1; i++) {
    if (i >= 1 && i <= total) pages.add(i)
  }

  const sorted = [...pages].sort((a, b) => a - b)
  const result: (number | '…')[] = []

  for (let i = 0; i < sorted.length; i++) {
    const page = sorted[i]!
    if (i > 0 && page - sorted[i - 1]! > 1) {
      result.push('…')
    }
    result.push(page)
  }

  return result
}

type PaginationControlsProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function PaginationControls({
  page,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  const pages = buildPageList(page, totalPages)

  return (
    <nav className={styles.bar} aria-label="Pagination">
      <button
        type="button"
        className={styles.ctrl}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        Prev
      </button>

      {pages.map((item, index) =>
        item === '…' ? (
          <span key={`e-${index}`} className={styles.ellipsis} aria-hidden>
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={
              item === page
                ? `${styles.ctrl} ${styles.ctrlActive}`
                : styles.ctrl
            }
            aria-current={item === page ? 'page' : undefined}
            aria-label={`Page ${item}`}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className={styles.ctrl}
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        Next
      </button>
    </nav>
  )
}
