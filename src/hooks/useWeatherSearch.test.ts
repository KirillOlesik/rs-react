import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useWeatherSearch } from './useWeatherSearch';
import * as api from '../api/weatherApi';

vi.mock('../api/weatherApi');

describe('useWeatherSearch - initial', () => {
  it('starts with idle status', () => {
    const { result } = renderHook(() => useWeatherSearch());
    expect(result.current.status).toBe('idle');
    expect(result.current.result).toBeNull();
  });
});

describe('useWeatherSearch - search flow', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('transitions to success and updates result', async () => {
    vi.mocked(api.searchCity).mockResolvedValueOnce({
      name: 'London',
      latitude: 51.5,
      longitude: -0.1,
    });
    vi.mocked(api.fetchWeather).mockResolvedValueOnce({
      tempC: 20,
      code: 0,
      fetchedAt: 123,
    });

    const { result } = renderHook(() => useWeatherSearch());
    act(() => {
      result.current.search('London', 'metric');
    });
    expect(result.current.status).toBe('loading');

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });
    expect(result.current.result).toEqual({
      name: 'London',
      latitude: 51.5,
      longitude: -0.1,
      units: 'metric',
      weather: { tempC: 20, code: 0, fetchedAt: 123 },
    });
  });

  it('transitions to error if city not found', async () => {
    vi.mocked(api.searchCity).mockResolvedValueOnce(null);
    const { result } = renderHook(() => useWeatherSearch());
    act(() => {
      result.current.search('UnknownCity', 'metric');
    });

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    });
    expect(result.current.error).toContain('не найден');
  });
});
