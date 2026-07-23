export type NamedResource = {
  name: string
  url: string
}

export type PokemonListItem = NamedResource

export type PokemonListResponse = {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export type PokemonTypeSlot = {
  slot: number
  type: NamedResource
}

export type PokemonStat = {
  base_stat: number
  effort: number
  stat: NamedResource
}

export type PokemonAbilitySlot = {
  is_hidden: boolean
  slot: number
  ability: NamedResource
}

export type PokemonSprites = {
  front_default: string | null
  front_shiny: string | null
  other?: {
    'official-artwork'?: {
      front_default: string | null
    }
  }
}

export type PokemonDetail = {
  id: number
  name: string
  height: number
  weight: number
  base_experience: number | null
  types: PokemonTypeSlot[]
  stats: PokemonStat[]
  abilities: PokemonAbilitySlot[]
  sprites: PokemonSprites
}

export type PokemonCardData = {
  id: number
  name: string
  spriteUrl: string
}
