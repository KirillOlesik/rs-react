import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacter } from '../../api/characters';
import { useCharacter } from '../useCharacter';

vi.mock('../../api/characters', () => ({
  getCharacter: vi.fn(),
}));

const mockedGetCharacter = vi.mocked(getCharacter);

describe('useCharacter', () => {
  beforeEach(() => vi.clearAllMocks());

  it('does not call API for invalid ids', () => {
    const { result } = renderHook(() => useCharacter(Number.NaN));
    expect(result.current).toMatchObject({
      data: null,
      loading: false,
      error: null,
    });
    expect(typeof result.current.retry).toBe('function');
    expect(mockedGetCharacter).not.toHaveBeenCalled();
  });

  it('loads character data', async () => {
    mockedGetCharacter.mockResolvedValue({
      id: 5,
      name: 'Jerry',
    } as never);

    const { result } = renderHook(() => useCharacter(5));
    expect(result.current.loading).toBe(true);

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toMatchObject({ name: 'Jerry' });
  });

  it('returns data null when API returns null (404)', async () => {
    mockedGetCharacter.mockResolvedValue(null);

    const { result } = renderHook(() => useCharacter(999));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();
  });
});
