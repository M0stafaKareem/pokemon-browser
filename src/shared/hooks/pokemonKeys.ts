export type InfiniteListVariant = 'load-more' | 'infinite-scroll'

export const pokemonKeys = {
  all: ['pokemon'] as const,
  list: (page: number, pageSize: number) =>
    [...pokemonKeys.all, 'list', page, pageSize] as const,
  infinite: (pageSize: number, variant: InfiniteListVariant) =>
    [...pokemonKeys.all, 'infinite', variant, pageSize] as const,
  detail: (id: string) => [...pokemonKeys.all, 'detail', id] as const,
}
