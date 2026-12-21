import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacters } from '../../api/characters';
import { useCharacters } from '../useCharacters';

vi.mock('../../api/characters', () => ({
  getCharacters: vi.fn(),
}));

const mockedGetCharacters = vi.mocked(getCharacters);

describe('useCharacters', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('loads data and stops loading', async () => {
    mockedGetCharacters.mockResolvedValue({
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [],
    });

    const { result } = renderHook(() => useCharacters(1, 'rick'));

    expect(result.current.loading).toBe(true);

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).not.toBeNull();
    expect(result.current.error).toBeNull();
    expect(mockedGetCharacters).toHaveBeenCalledWith(1, 'rick', expect.any(Object));
  });

  it('sets error on failure', async () => {
    mockedGetCharacters.mockRejectedValue(new Error('boom'));

    const { result } = renderHook(() => useCharacters(1));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error?.message).toBe('boom');
    expect(result.current.data).toBeNull();
  });

  it('ignores AbortError', async () => {
    mockedGetCharacters.mockRejectedValue(
      Object.assign(new Error('aborted'), { name: 'AbortError' }),
    );

    const { result } = renderHook(() => useCharacters(1));

    // loading остаётся true, т.к. отменённый запрос не выставляет error/data
    await waitFor(() => expect(mockedGetCharacters).toHaveBeenCalled());
    expect(result.current.error).toBeNull();
  });
});
