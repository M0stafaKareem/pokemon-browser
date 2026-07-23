import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import type { PokemonCardData } from '@/shared/types/pokemon'
import { PokemonImage } from './PokemonImage'
import styles from './PokemonCard.module.css'

type PokemonCardProps = {
  pokemon: PokemonCardData
  from?: string
  style?: CSSProperties
}

export function PokemonCard({ pokemon, from, style }: PokemonCardProps) {
  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      state={{ from }}
      className={styles.card}
      style={style}
      aria-label={`View details for ${pokemon.name}`}
    >
      <div className={styles.spriteWrap}>
        <PokemonImage
          className={styles.sprite}
          src={pokemon.spriteUrl}
          alt=""
          loading="lazy"
          width={128}
          height={128}
        />
      </div>
      <span className={styles.name}>{pokemon.name}</span>
      <span className={styles.idBadge}>
        #{String(pokemon.id).padStart(3, '0')}
      </span>
    </Link>
  )
}
