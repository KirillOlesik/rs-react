import { useCallback, useEffect, useState } from 'react';
import { getCharacter } from '../api/characters';
import type { Character } from '../types/character';

function isAbortError(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'name' in err &&
    (err as { name?: unknown }).name === 'AbortError'
  );
}

type CharacterState = {
  key: string;
  data: Character | null;
  error: Error | null;
};

export function useCharacter(id: number | undefined) {
  const [attempt, setAttempt] = useState(0);
  const validId = id !== undefined && Number.isInteger(id) && id >= 1;
  const requestKey = validId ? `${id}|${attempt}` : 'invalid';
  const [state, setState] = useState<CharacterState | null>(null);

  useEffect(() => {
    if (!validId || id === undefined) return;

    const controller = new AbortController();
    const key = `${id}|${attempt}`;

    getCharacter(id, { signal: controller.signal })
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
  }, [validId, id, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);

  if (!validId) {
    return { data: null, loading: false, error: null, retry };
  }

  const current = state !== null && state.key === requestKey ? state : null;
  const loading = current === null;
  const data = current?.data ?? null;
  const error = current?.error ?? null;

  return { data, loading, error, retry };
}
