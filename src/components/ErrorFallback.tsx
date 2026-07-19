import styles from './ErrorFallback.module.css'

type ErrorFallbackProps = {
  error: Error
  resetErrorBoundary: () => void
}

export function ErrorFallback({ error, resetErrorBoundary }: ErrorFallbackProps) {
  return (
    <div className={styles.panel} role="alert">
      <h2 className={styles.title}>Something went wrong</h2>
      <p className={styles.message}>
        We couldn&apos;t load Pokémon data. {error.message || 'Please try again.'}
      </p>
      <button
        type="button"
        className={styles.retry}
        onClick={resetErrorBoundary}
      >
        Retry
      </button>
    </div>
  )
}
