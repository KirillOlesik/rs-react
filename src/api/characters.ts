import { fetchJson, BASE_URL } from './client';
import type { Character, CharacterListResponse } from '../types/character';

export type { Character, CharacterListResponse } from '../types/character';

export async function getCharacters(page: number, search?: string): Promise<CharacterListResponse> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) {
    params.set('name', search);
  }

  const data = await fetchJson<CharacterListResponse>(`${BASE_URL}/character?${params}`);

  if (!data) {
    return { results: [], info: { count: 0, pages: 0, next: null, prev: null } };
  }

  return data;
}

export async function getCharacter(id: number): Promise<Character | null> {
  return await fetchJson<Character>(`${BASE_URL}/character/${id}`);
}
