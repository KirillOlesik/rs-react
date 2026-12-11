import { useState, useRef, useEffect } from 'react';
import { searchCity, fetchWeather } from '../api/weatherApi';
import type { Units } from '../types';

export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

export interface SearchWeather {
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather: { tempC: number; code: number; fetchedAt: number };
}

export function useWeatherSearch() {
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [result, setResult] = useState<SearchWeather | null>(null);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  const search = async (city: string, units: Units) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const signal = controller.signal;

    setStatus('loading');
    setError(null);

    try {
      const geo = await searchCity(city, signal);
      if (geo === null) {
        throw new Error(`Город "${city}" не найден`);
      }

      const weather = await fetchWeather(geo.latitude, geo.longitude, units, signal);

      if (signal.aborted) return;

      setResult({ ...geo, units, weather });
      setStatus('success');
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return;

      setError(err instanceof Error ? err.message : 'Что-то пошло не так');
      setStatus('error');
    }
  };

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  return { status, result, error, search };
}
