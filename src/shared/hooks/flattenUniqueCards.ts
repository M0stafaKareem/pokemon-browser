import type { PokemonCardData } from '@/shared/types/pokemon'

export function flattenUniqueCards(
  pages: { cards: PokemonCardData[] }[],
): PokemonCardData[] {
  const seen = new Set<number>()
  const unique: PokemonCardData[] = []

  for (const page of pages) {
    for (const card of page.cards) {
      if (seen.has(card.id)) continue
      seen.add(card.id)
      unique.push(card)
    }
  }

  return unique
}
