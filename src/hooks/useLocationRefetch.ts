import { useEffect } from 'react';
import { fetchWeather } from '../api/weatherApi';
import type { SavedLocation } from '../types';

export function useLocationRefetch(
  location: SavedLocation,
  onFetchSuccess: (id: string, weather: NonNullable<SavedLocation['weather']>) => void,
  onFetchError: (id: string, error: string) => void,
) {
  useEffect(() => {
    if (location.status !== 'loading') return;

    const controller = new AbortController();
    const { signal } = controller;

    fetchWeather(location.latitude, location.longitude, location.units, signal)
      .then((weather) => {
        if (!signal.aborted) {
          onFetchSuccess(location.id, weather);
        }
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Ошибка обновления погоды';
        onFetchError(location.id, message);
      });

    return () => controller.abort();
  }, [
    location.status,
    location.id,
    location.latitude,
    location.longitude,
    location.units,
    onFetchSuccess,
    onFetchError,
  ]);
}
