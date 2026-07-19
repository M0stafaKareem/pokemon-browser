import {
  useSuspenseInfiniteQuery,
  useSuspenseQuery,
} from '@tanstack/react-query'
import {
  PAGE_SIZE,
  fetchPokemonById,
  fetchPokemonList,
  getPokemonIdFromUrl,
  getSpriteUrl,
} from '../api/pokeapi'
import type { PokemonCardData } from '../types/pokemon'

export type InfiniteListVariant = 'load-more' | 'infinite-scroll'

export const pokemonKeys = {
  all: ['pokemon'] as const,
  list: (page: number, pageSize: number) =>
    [...pokemonKeys.all, 'list', page, pageSize] as const,
  infinite: (pageSize: number, variant: InfiniteListVariant) =>
    [...pokemonKeys.all, 'infinite', variant, pageSize] as const,
  detail: (id: string) => [...pokemonKeys.all, 'detail', id] as const,
}

function mapListToCards(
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

export function usePokemonPage(page: number, pageSize: number = PAGE_SIZE) {
  return useSuspenseQuery({
    queryKey: pokemonKeys.list(page, pageSize),
    queryFn: async () => {
      const offset = (page - 1) * pageSize
      const data = await fetchPokemonList(offset, pageSize)
      return {
        ...data,
        cards: mapListToCards(data.results),
        totalPages: Math.max(1, Math.ceil(data.count / pageSize)),
      }
    },
  })
}

export function usePokemonInfinite(
  pageSize: number = PAGE_SIZE,
  variant: InfiniteListVariant = 'load-more',
) {
  return useSuspenseInfiniteQuery({
    queryKey: pokemonKeys.infinite(pageSize, variant),
    queryFn: async ({ pageParam }) => {
      const data = await fetchPokemonList(pageParam, pageSize)
      return {
        ...data,
        cards: mapListToCards(data.results),
        offset: pageParam,
      }
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      if (!lastPage.next) return undefined
      return lastPage.offset + pageSize
    },
  })
}

export function usePokemonDetail(id: string) {
  return useSuspenseQuery({
    queryKey: pokemonKeys.detail(id),
    queryFn: () => fetchPokemonById(id),
  })
}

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
