import { useState, useEffect } from 'react';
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

interface SearchRequest {
  city: string;
  units: Units;
  nonce: number;
}

export function useWeatherSearch() {
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [result, setResult] = useState<SearchWeather | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [request, setRequest] = useState<SearchRequest | null>(null);

  const search = (city: string, units: Units) => {
    setRequest({ city, units, nonce: Date.now() });
  };

  useEffect(() => {
    if (!request) return;

    const controller = new AbortController();
    const { signal } = controller;

    const run = async () => {
      setStatus('loading');
      setError(null);

      try {
        const geo = await searchCity(request.city, signal);
        if (!geo) throw new Error(`Город "${request.city}" не найден`);

        const weather = await fetchWeather(geo.latitude, geo.longitude, request.units, signal);
        if (signal.aborted) return;

        setResult({ ...geo, units: request.units, weather });
        setStatus('success');
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Что-то пошло не так');
        setStatus('error');
      }
    };

    void run();
    return () => controller.abort();
  }, [request]);

  return { status, result, error, search };
}
