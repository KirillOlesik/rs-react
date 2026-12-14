import type { SearchWeather } from '../hooks/useWeatherSearch';

interface WeatherCardProps {
  data: SearchWeather;
  onSave: () => void;
}

export function WeatherCard({ data, onSave }: WeatherCardProps) {
  const tempUnit = data.units === 'metric' ? '°C' : '°F';
  const temp = Math.round(data.weather.tempC);

  return (
    <article className="weather-card glass-card">
      <h2>{data.name}</h2>
      <p>
        <span aria-label="Temperature">{temp}</span>
        {tempUnit}
      </p>
      <p>Weather code: {data.weather.code}</p>
      <button type="button" onClick={onSave}>
        Save
      </button>
    </article>
  );
}
