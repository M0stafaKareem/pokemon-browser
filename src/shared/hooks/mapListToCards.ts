import {
  getPokemonIdFromUrl,
  getSpriteUrl,
} from '@/shared/api/pokeapi'
import type { PokemonCardData } from '@/shared/types/pokemon'

export function mapListToCards(
  results: { name: string; url: string }[],
): PokemonCardData[] {
  return results.map((item) => {
    const id = getPokemonIdFromUrl(item.url)
    return {
      id,
      name: item.name,
      spriteUrl: getSpriteUrl(id),
    }
  })
}
