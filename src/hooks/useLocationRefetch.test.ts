import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useLocationRefetch } from './useLocationRefetch';
import * as api from '../api/weatherApi';
import type { SavedLocation } from '../types';

vi.mock('../api/weatherApi');

const loadingLoc: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  status: 'loading',
};

describe('useLocationRefetch - success', () => {
  beforeEach(() => vi.clearAllMocks());

  it('calls fetchWeather and reports success', async () => {
    const weather = { tempC: 22, code: 0, fetchedAt: 10 };
    vi.mocked(api.fetchWeather).mockResolvedValueOnce(weather);
    const onSuccess = vi.fn();
    const onError = vi.fn();

    renderHook(() => useLocationRefetch(loadingLoc, onSuccess, onError));

    await waitFor(() => expect(onSuccess).toHaveBeenCalledWith('1', weather));
    expect(api.fetchWeather).toHaveBeenCalledWith(51.5, -0.1, 'metric', expect.any(AbortSignal));
    expect(onError).not.toHaveBeenCalled();
  });
});

describe('useLocationRefetch - errors', () => {
  beforeEach(() => vi.clearAllMocks());

  it('reports generic error on failure', async () => {
    vi.mocked(api.fetchWeather).mockRejectedValueOnce(new Error('Network failed'));
    const onSuccess = vi.fn();
    const onError = vi.fn();

    renderHook(() => useLocationRefetch(loadingLoc, onSuccess, onError));

    await waitFor(() => expect(onError).toHaveBeenCalledWith('1', 'Network failed'));
    expect(onSuccess).not.toHaveBeenCalled();
  });

  it('ignores AbortError', async () => {
    const abortError = new Error('Aborted');
    abortError.name = 'AbortError';
    vi.mocked(api.fetchWeather).mockRejectedValueOnce(abortError);
    const onSuccess = vi.fn();
    const onError = vi.fn();

    renderHook(() => useLocationRefetch(loadingLoc, onSuccess, onError));

    await waitFor(() => expect(api.fetchWeather).toHaveBeenCalled());
    expect(onSuccess).not.toHaveBeenCalled();
    expect(onError).not.toHaveBeenCalled();
  });
});

describe('useLocationRefetch - unmount abort', () => {
  beforeEach(() => vi.clearAllMocks());

  it('aborts request on unmount', () => {
    let capturedSignal: AbortSignal | undefined;
    vi.mocked(api.fetchWeather).mockImplementation((...args) => {
      capturedSignal = args[3];
      return new Promise(() => {});
    });

    const { unmount } = renderHook(() => useLocationRefetch(loadingLoc, vi.fn(), vi.fn()));
    unmount();

    expect(capturedSignal?.aborted).toBe(true);
  });
});
