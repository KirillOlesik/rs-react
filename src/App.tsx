import { useWeatherSearch } from './hooks/useWeatherSearch';
import { useSavedLocations } from './hooks/useSavedLocations';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { SavedLocations } from './components/SavedLocations';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorTrigger } from './components/ErrorTrigger';

export function App() {
  const { status, result, error, search } = useWeatherSearch();
  const { locations, addLocation, removeLocation, refetchLocation, refetchSuccess, refetchError } =
    useSavedLocations();

  const handleSave = () => {
    if (!result) return;
    addLocation({
      id: crypto.randomUUID(),
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      units: result.units,
      weather: result.weather,
      status: 'success',
      error: undefined,
    });
  };

  return (
    <ErrorBoundary>
      <main>
        <h1>Weather Dashboard</h1>
        <SearchBar onSearch={search} isLoading={status === 'loading'} />
        {status === 'loading' && <output>Loading...</output>}
        {status === 'error' && <p role="alert">{error}</p>}
        {status === 'success' && result && <WeatherCard data={result} onSave={handleSave} />}
        <SavedLocations
          locations={locations}
          onRemove={removeLocation}
          onRefetch={refetchLocation}
          onFetchSuccess={refetchSuccess}
          onFetchError={refetchError}
        />
        <ErrorTrigger />
      </main>
    </ErrorBoundary>
  );
}
