import { useCallback, useEffect, useState } from 'react';
import { getCharacters } from '../api/characters';
import type { CharacterListResponse } from '../types/character';

function isAbortError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'name' in err &&
    (err as { name?: unknown }).name === 'AbortError'
  );
}

type CharactersState = {
  key: string;
  data: CharacterListResponse | null;
  error: Error | null;
};

export function useCharacters(page: number, search?: string) {
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${page}|${search ?? ''}|${attempt}`;
  const [state, setState] = useState<CharactersState | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const key = requestKey;

    getCharacters(page, search, { signal: controller.signal })
      .then((result) => {
        if (controller.signal.aborted) return;
        setState({ key, data: result, error: null });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted || isAbortError(err)) return;
        setState({
          key,
          data: null,
          error: err instanceof Error ? err : new Error('Ошибка загрузки'),
        });
      });

    return () => controller.abort();
  }, [page, search, requestKey]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  const current = state !== null && state.key === requestKey ? state : null;
  const loading = current === null;
  const data = current?.data ?? null;
  const error = current?.error ?? null;

  return { data, loading, error, retry };
}
