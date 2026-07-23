import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { PAGE_SIZE, fetchPokemonList } from '@/shared/api/pokeapi'
import { mapListToCards } from '@/shared/hooks/mapListToCards'
import {
  pokemonKeys,
  type InfiniteListVariant,
} from '@/shared/hooks/pokemonKeys'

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
