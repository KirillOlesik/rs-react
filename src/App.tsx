import { useWeatherSearch } from './hooks/useWeatherSearch';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';

export function App() {
  const { status, result, error, search } = useWeatherSearch();

  return (
    <main>
      <h1>Weather Dashboard</h1>

      <SearchBar onSearch={search} isLoading={status === 'loading'} />

      {status === 'loading' && <output>Loading...</output>}
      {status === 'error' && <p role="alert">{error}</p>}

      {status === 'success' && result && <WeatherCard data={result} />}
    </main>
  );
}
