import { usePokemonInfinite } from '@/shared/hooks/usePokemonInfinite'

export function useInfiniteScrollPokemon(pageSize: number) {
  return usePokemonInfinite(pageSize, 'infinite-scroll')
}
