import styles from './DetailSkeleton.module.css'

export function DetailSkeleton() {
  return (
    <div
      className={styles.section}
      aria-busy="true"
      aria-label="Loading Pokémon details"
    >
      <div className={`${styles.bone} ${styles.back}`} />

      <div className={styles.card}>
        <div className={styles.hero}>
          <div className={`${styles.bone} ${styles.heroName}`} />
          <div className={`${styles.bone} ${styles.heroId}`} />
        </div>

        <div className={styles.body}>
          <div className={styles.left}>
            <div className={`${styles.bone} ${styles.art}`} />
            <div className={styles.types}>
              <div className={`${styles.bone} ${styles.typeBadge}`} />
              <div className={`${styles.bone} ${styles.typeBadge}`} />
            </div>
            <div className={styles.measures}>
              <div className={`${styles.bone} ${styles.measureCard}`} />
              <div className={`${styles.bone} ${styles.measureCard}`} />
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.block}>
              <div className={`${styles.bone} ${styles.blockTitle}`} />
              <div className={styles.statList}>
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className={styles.statRow}>
                    <div className={styles.statMeta}>
                      <div className={`${styles.bone} ${styles.statLabel}`} />
                      <div className={`${styles.bone} ${styles.statValue}`} />
                    </div>
                    <div className={`${styles.bone} ${styles.statBar}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.block}>
              <div className={`${styles.bone} ${styles.blockTitle}`} />
              <div className={styles.abilities}>
                <div className={`${styles.bone} ${styles.ability}`} />
                <div className={`${styles.bone} ${styles.ability}`} />
              </div>
            </div>

            <div className={styles.block}>
              <div className={`${styles.bone} ${styles.blockTitle}`} />
              <div className={`${styles.bone} ${styles.xp}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
