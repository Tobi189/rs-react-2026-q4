import type { CharactersResponse } from '../types/character';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function getCharacters(
  page: number,
  search: string,
  signal: AbortSignal,
): Promise<CharactersResponse> {
  const params = new URLSearchParams({
    page: String(page),
  });

  if (search) {
    params.set('name', search);
  }
  const response = await fetch(`${BASE_URL}/?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.status}`);
  }

  return response.json();
}
