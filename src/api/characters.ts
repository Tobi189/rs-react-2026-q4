import type { CharactersResponse } from '../types/character';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function getCharacters(
  page: number,
  signal: AbortSignal,
): Promise<CharactersResponse> {
  const response = await fetch(`${BASE_URL}/?page=${page}`, { signal });
  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.status}`);
  }

  return response.json();
}
