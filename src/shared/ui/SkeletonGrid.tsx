import styles from './SkeletonGrid.module.css'

type SkeletonGridProps = {
  count?: number
}

export function SkeletonGrid({ count = 10 }: SkeletonGridProps) {
  return (
    <div
      className={styles.grid}
      aria-busy="true"
      aria-label="Loading Pokémon"
    >
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={styles.card}>
          <div className={`${styles.bone} ${styles.boneSprite}`} />
          <div className={`${styles.bone} ${styles.boneName}`} />
          <div className={`${styles.bone} ${styles.boneId}`} />
        </div>
      ))}
    </div>
  )
}
