import { useEffect, useState } from 'react';
import { getCharacters } from '../api/characters';
import type { CharacterListResponse } from '../types/character';

export function useCharacters(page: number, search?: string) {
  const [data, setData] = useState<CharacterListResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    getCharacters(page, search)
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [page, search]);

  return { data, loading, error };
}
