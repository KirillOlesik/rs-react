import type { SearchWeather } from '../hooks/useWeatherSearch';

interface WeatherCardProps {
  data: SearchWeather;
}

export function WeatherCard({ data }: WeatherCardProps) {
  const tempUnit = data.units === 'metric' ? '°C' : '°F';
  const temp = Math.round(data.weather.tempC);

  return (
    <article>
      <h2>{data.name}</h2>
      <p>
        <span aria-label="Temperature">{temp}</span>
        {tempUnit}
      </p>
      <p>Weather code: {data.weather.code}</p>
    </article>
  );
}
