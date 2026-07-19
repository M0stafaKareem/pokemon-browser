import type { PokemonCardData } from '../types/pokemon'
import { PokemonCard } from './PokemonCard'
import styles from './PokemonGrid.module.css'

type PokemonGridProps = {
  pokemon: PokemonCardData[]
  from?: string
}

export function PokemonGrid({ pokemon, from }: PokemonGridProps) {
  return (
    <div className={styles.grid} role="list">
      {pokemon.map((item, index) => (
        <div key={item.id} role="listitem">
          <PokemonCard
            pokemon={item}
            from={from}
            style={{ animationDelay: `${Math.min(index, 9) * 40}ms` }}
          />
        </div>
      ))}
    </div>
  )
}
