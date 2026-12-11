import { describe, it, expect, vi, beforeEach } from 'vitest';
import { searchCity, fetchWeather } from './weatherApi';

const mockFetch = vi.fn();
vi.stubGlobal('fetch', mockFetch);

describe('weatherApi', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('searchCity', () => {
    it('returns location data on success', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [{ name: 'London', latitude: 51.5, longitude: -0.1 }],
        }),
      });

      const result = await searchCity('London', new AbortController().signal);

      expect(result).toEqual({
        name: 'London',
        latitude: 51.5,
        longitude: -0.1,
      });
      expect(mockFetch).toHaveBeenCalledTimes(1);
    });

    it('returns null if city not found', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({ results: [] }),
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
    it('returns weather data with correct unit conversion', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          current: { temperature_2m: 25, weather_code: 1 },
        }),
      });

      const result = await fetchWeather(10, 20, 'metric', new AbortController().signal);

      expect(result.tempC).toBe(25);
      expect(result.code).toBe(1);
      expect(result.fetchedAt).toBeTypeOf('number');

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('temperature_unit=celsius'),
        expect.any(Object),
      );
    });
  });
});
