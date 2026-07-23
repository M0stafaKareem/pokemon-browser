import { usePokemonInfinite } from '@/shared/hooks/usePokemonInfinite'

export function useLoadMorePokemon(pageSize: number) {
  return usePokemonInfinite(pageSize, 'load-more')
}
