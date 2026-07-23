import type { PokemonCardData } from '@/shared/types/pokemon'
import { PokemonCard } from './PokemonCard'
import styles from './PokemonGrid.module.css'

type PokemonGridProps = {
  pokemon: PokemonCardData[]
  from?: string
  /** When false, cards appear instantly (avoids fade flash on infinite append). */
  animateEntrance?: boolean
}

export function PokemonGrid({
  pokemon,
  from,
  animateEntrance = true,
}: PokemonGridProps) {
  return (
    <div className={styles.grid} role="list">
      {pokemon.map((item, index) => (
        <div key={item.id} role="listitem">
          <PokemonCard
            pokemon={item}
            from={from}
            style={
              animateEntrance
                ? { animationDelay: `${Math.min(index, 9) * 40}ms` }
                : { animation: 'none' }
            }
          />
        </div>
      ))}
    </div>
  )
}
