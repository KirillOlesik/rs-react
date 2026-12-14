import type { SavedLocation } from '../types';
import type { SearchWeather } from '../hooks/useWeatherSearch';

export function buildSavedLocation(result: SearchWeather): SavedLocation {
  return {
    id: crypto.randomUUID(),
    name: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
    units: result.units,
    weather: result.weather,
    status: 'success',
    error: undefined,
  };
}
