import type { PokemonDetail, PokemonListResponse } from '@/shared/types/pokemon'

const API_BASE = 'https://pokeapi.co/api/v2'

export const PAGE_SIZE = 12

export function getPokemonIdFromUrl(url: string): number {
  const parts = url.replace(/\/$/, '').split('/')
  const id = Number(parts[parts.length - 1])
  if (Number.isNaN(id)) {
    throw new Error(`Unable to parse Pokémon id from url: ${url}`)
  }
  return id
}

export function getSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${url}`)
  }

  return response.json() as Promise<T>
}

export async function fetchPokemonList(
  offset: number,
  limit: number = PAGE_SIZE,
): Promise<PokemonListResponse> {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  })

  return fetchJson<PokemonListResponse>(`${API_BASE}/pokemon?${params}`)
}

export async function fetchPokemonById(id: string | number): Promise<PokemonDetail> {
  return fetchJson<PokemonDetail>(`${API_BASE}/pokemon/${id}`)
}
