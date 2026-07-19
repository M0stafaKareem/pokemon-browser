import styles from './PokeballSpinner.module.css'

type PokeballSpinnerProps = {
  label?: string
}

export function PokeballSpinner({
  label = 'Catching more Pokémon…',
}: PokeballSpinnerProps) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <div className={styles.ball} aria-hidden>
        <span className={styles.band} />
        <span className={styles.button} />
      </div>
      <p className={styles.label}>{label}</p>
    </div>
  )
}
