import styles from './PokeballSpinner.module.css'

type PokeballSpinnerProps = {
  label?: string
  active?: boolean
}

export function PokeballSpinner({
  label = 'Catching more Pokémon…',
  active = true,
}: PokeballSpinnerProps) {
  return (
    <div
      className={`${styles.wrap}${active ? '' : ` ${styles.paused}`}`}
      role="status"
      aria-live={active ? 'polite' : 'off'}
      aria-hidden={!active}
    >
      <div className={styles.ball} aria-hidden>
        <span className={styles.band} />
        <span className={styles.button} />
      </div>
      <p className={styles.label}>{label}</p>
    </div>
  )
}
