import { useSuspenseQuery } from '@tanstack/react-query'
import { fetchPokemonById } from '@/shared/api/pokeapi'
import { pokemonKeys } from '@/shared/hooks/pokemonKeys'

export function usePokemonDetail(id: string) {
  return useSuspenseQuery({
    queryKey: pokemonKeys.detail(id),
    queryFn: () => fetchPokemonById(id),
  })
}
