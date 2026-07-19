import { Link, useLocation, useParams } from 'react-router'
import { usePokemonDetail } from '../hooks/usePokemon'
import { QueryBoundary } from '../components/QueryBoundary'
import { SkeletonGrid } from '../components/SkeletonGrid'
import { typeColors } from '../styles/typeColors'
import styles from './PokemonDetailPage.module.css'

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Attack',
  'special-defense': 'Sp. Defense',
  speed: 'Speed',
}

const STAT_MAX = 255

function formatDecimeters(value: number): string {
  return `${(value / 10).toFixed(1)} m`
}

function formatHectograms(value: number): string {
  return `${(value / 10).toFixed(1)} kg`
}

function formatAbilityName(name: string): string {
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function HeightIcon() {
  return (
    <svg
      className={styles.measureIcon}
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M6 3h12v18H6z" />
      <path d="M6 7h4M6 11h3M6 15h4M6 19h3" />
    </svg>
  )
}

function WeightIcon() {
  return (
    <svg
      className={styles.measureIcon}
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M12 4a3 3 0 0 1 3 3v1h4l-1.5 10h-11L5 8h4V7a3 3 0 0 1 3-3z" />
      <path d="M9.5 13h5" />
    </svg>
  )
}

function SparkleIcon() {
  return (
    <svg
      className={styles.sparkle}
      viewBox="0 0 24 24"
      aria-hidden
      fill="currentColor"
    >
      <path d="M12 2l1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6L12 2z" />
    </svg>
  )
}

function DetailContent() {
  const { id = '' } = useParams()
  const location = useLocation()
  const from =
    (location.state as { from?: string } | null)?.from ?? '/pagination'

  const { data } = usePokemonDetail(id)

  const artwork =
    data.sprites.other?.['official-artwork']?.front_default ??
    data.sprites.front_default ??
    ''

  const primaryType = data.types[0]?.type.name ?? 'normal'
  const primaryColor = typeColors[primaryType] ?? '#3A4F6A'
  const secondaryType = data.types[1]?.type.name
  const secondaryColor = secondaryType
    ? (typeColors[secondaryType] ?? primaryColor)
    : primaryColor

  return (
    <section className={styles.section}>
      <Link to={from} className={styles.back}>
        ← Back to list
      </Link>

      <article className={styles.card}>
        <header
          className={styles.hero}
          style={{
            background: `linear-gradient(115deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
          }}
        >
          <div className={styles.heroTitle}>
            <SparkleIcon />
            <h1 className={styles.name}>{data.name}</h1>
          </div>
          <p className={styles.idLabel}>#{String(data.id).padStart(3, '0')}</p>
        </header>

        <div className={styles.body}>
          <div className={styles.left}>
            <div className={styles.art}>
              {artwork ? (
                <img
                  className={styles.sprite}
                  src={artwork}
                  alt={`${data.name} artwork`}
                />
              ) : (
                <p>No sprite available</p>
              )}
            </div>

            <div className={styles.types}>
              {data.types.map(({ type, slot }) => (
                <span
                  key={slot}
                  className={styles.typeBadge}
                  style={{
                    backgroundColor:
                      typeColors[type.name] ?? 'var(--color-ink-muted)',
                  }}
                >
                  {type.name}
                </span>
              ))}
            </div>

            <div className={styles.measures}>
              <div className={styles.measureCard}>
                <HeightIcon />
                <div>
                  <p className={styles.measureLabel}>Height</p>
                  <p className={styles.measureValue}>
                    {formatDecimeters(data.height)}
                  </p>
                </div>
              </div>
              <div className={styles.measureCard}>
                <WeightIcon />
                <div>
                  <p className={styles.measureLabel}>Weight</p>
                  <p className={styles.measureValue}>
                    {formatHectograms(data.weight)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.right}>
            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Base Stats</h2>
              <ul className={styles.statList}>
                {data.stats.map((item) => {
                  const label =
                    STAT_LABELS[item.stat.name] ?? formatAbilityName(item.stat.name)
                  const width = Math.min(
                    100,
                    Math.round((item.base_stat / STAT_MAX) * 100),
                  )

                  return (
                    <li key={item.stat.name} className={styles.statRow}>
                      <div className={styles.statMeta}>
                        <span className={styles.statLabel}>{label}</span>
                        <span className={styles.statValue}>{item.base_stat}</span>
                      </div>
                      <div
                        className={styles.statTrack}
                        role="meter"
                        aria-label={label}
                        aria-valuemin={0}
                        aria-valuemax={STAT_MAX}
                        aria-valuenow={item.base_stat}
                      >
                        <span
                          className={styles.statFill}
                          style={{
                            width: `${width}%`,
                            backgroundColor: primaryColor,
                          }}
                        />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Abilities</h2>
              <ul className={styles.abilityList}>
                {data.abilities.map((item) => (
                  <li key={item.ability.name} className={styles.abilityItem}>
                    <span
                      className={
                        item.is_hidden
                          ? `${styles.abilityBadge} ${styles.abilityHidden}`
                          : styles.abilityBadge
                      }
                    >
                      {formatAbilityName(item.ability.name)}
                    </span>
                    {item.is_hidden ? (
                      <span className={styles.hiddenTag}>(Hidden)</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>

            <section className={styles.block}>
              <h2 className={styles.blockTitle}>Base Experience</h2>
              <p className={styles.xpValue}>
                {data.base_experience != null
                  ? `${data.base_experience} XP`
                  : '—'}
              </p>
            </section>
          </div>
        </div>
      </article>
    </section>
  )
}

export function PokemonDetailPage() {
  return (
    <QueryBoundary fallback={<SkeletonGrid count={1} />}>
      <DetailContent />
    </QueryBoundary>
  )
}
