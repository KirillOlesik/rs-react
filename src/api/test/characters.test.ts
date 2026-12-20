import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCharacter, getCharacters } from '../characters';
import { fetchJson } from '../client';

function mockResponse(status: number, body?: unknown) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: vi.fn().mockResolvedValue(body),
  } as unknown as Response;
}

describe('api/characters', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('getCharacters builds url with page and search and returns data', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      mockResponse(200, {
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [],
      }),
    );

    await getCharacters(2, 'rick');

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url] = fetchMock.mock.calls[0];
    expect(String(url)).toContain('/character?page=2&name=rick');
  });

  it('getCharacters returns empty list on 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse(404));

    await expect(getCharacters(1, 'zzzzz')).resolves.toEqual({
      results: [],
      info: { count: 0, pages: 0, next: null, prev: null },
    });
  });

  it('getCharacters throws on 500', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse(500));

    await expect(getCharacters(1)).rejects.toThrow('HTTP 500');
  });

  it('getCharacter returns character or null on 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      mockResponse(200, { id: 5, name: 'Jerry' }),
    );
    await expect(getCharacter(5)).resolves.toMatchObject({
      id: 5,
      name: 'Jerry',
    });

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(mockResponse(404));
    await expect(getCharacter(999)).resolves.toBeNull();
  });

  it('fetchJson throws timeout error when request hangs', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(
      (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(Object.assign(new Error('Aborted'), { name: 'AbortError' }));
          });
        }),
    );

    await expect(fetchJson('https://example.test', undefined, 10)).rejects.toThrow(
      'Превышено время ожидания запроса',
    );
  });
});
