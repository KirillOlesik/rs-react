import type { GeocodingResult, ForecastResponse, Units } from '../types';

export interface GeocodedLocation {
  name: string;
  latitude: number;
  longitude: number;
}

export async function searchCity(
  query: string,
  signal: AbortSignal,
): Promise<GeocodedLocation | null> {
  const res = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1`,
    { signal },
  );
  if (!res.ok) throw new Error('Ошибка при поиске города');

  const data = (await res.json()) as GeocodingResult;

  if (!data.results || data.results.length === 0) return null;

  const { name, latitude, longitude } = data.results[0];
  return { name, latitude, longitude };
}

export async function fetchWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal: AbortSignal,
): Promise<{ tempC: number; code: number; fetchedAt: number }> {
  const tempUnit = units === 'metric' ? 'celsius' : 'fahrenheit';

  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${tempUnit}`,
    { signal },
  );
  if (!res.ok) throw new Error('Ошибка при загрузке погоды');

  const data = (await res.json()) as ForecastResponse;
  if (!data.current) {
    throw new Error('Неверный формат ответа от API: отсутствуют данные о погоде');
  }
  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
