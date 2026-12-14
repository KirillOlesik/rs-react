import { describe, it, expect, vi, beforeEach } from 'vitest';
import { searchCity, fetchWeather } from './weatherApi';

const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);

describe('searchCity', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns location data on success', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          results: [{ name: 'London', latitude: 51.5, longitude: -0.1 }],
        }),
    });
    const result = await searchCity('London', new AbortController().signal);
    expect(result).toEqual({ name: 'London', latitude: 51.5, longitude: -0.1 });
  });

  it('returns null if city not found', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ results: [] }),
    });
    const result = await searchCity('UnknownCity', new AbortController().signal);
    expect(result).toBeNull();
  });

  it('throws error on network failure', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false });
    await expect(searchCity('Paris', new AbortController().signal)).rejects.toThrow(
      'Ошибка при поиске города',
    );
  });
});

describe('fetchWeather', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns weather data with correct unit conversion', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ current: { temperature_2m: 25, weather_code: 1 } }),
    });
    const result = await fetchWeather(10, 20, 'metric', new AbortController().signal);
    expect(result.tempC).toBe(25);
    expect(result.code).toBe(1);
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('temperature_unit=celsius'),
      expect.any(Object),
    );
  });
});
