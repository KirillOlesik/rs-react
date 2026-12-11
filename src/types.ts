export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}
// Geocoding API — https://geocoding-api.open-meteo.com/v1/search?name=London&count=1
export interface GeocodingResult {
  results?: Array<{
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    elevation?: number;
    country?: string;
    admin1?: string;
    timezone?: string;
  }>;
}

// Forecast API — https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current=temperature_2m,weather_code&temperature_unit=celsius
export interface ForecastResponse {
  latitude: number;
  longitude: number;
  timezone?: string;
  current?: {
    time: string;
    temperature_2m: number;
    weather_code: number;
    is_day?: number;
  };
  current_units?: {
    temperature_2m?: string;
  };
}
