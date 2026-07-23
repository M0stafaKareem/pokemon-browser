import { useSuspenseQuery } from '@tanstack/react-query'
import { PAGE_SIZE, fetchPokemonList } from '@/shared/api/pokeapi'
import { mapListToCards } from '@/shared/hooks/mapListToCards'
import { pokemonKeys } from '@/shared/hooks/pokemonKeys'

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
