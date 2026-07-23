import styles from './LoadMoreButton.module.css'

type LoadMoreButtonProps = {
  onClick: () => void
  disabled?: boolean
  isLoading?: boolean
  hasMore?: boolean
}

export function LoadMoreButton({
  onClick,
  disabled,
  isLoading,
  hasMore = true,
}: LoadMoreButtonProps) {
  if (!hasMore) {
    return (
      <button type="button" className={styles.button} disabled>
        All Pokémon loaded
      </button>
    )
  }

  return (
    <button
      type="button"
      className={styles.button}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? 'Loading…' : 'Load More'}
    </button>
  )
}
