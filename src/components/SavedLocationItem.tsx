import { useLocationRefetch } from '../hooks/useLocationRefetch';
import type { SavedLocation } from '../types';

interface SavedLocationItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
  onFetchSuccess: (id: string, weather: NonNullable<SavedLocation['weather']>) => void;
  onFetchError: (id: string, error: string) => void;
}

export function SavedLocationItem({
  location,
  onRemove,
  onRefetch,
  onFetchSuccess,
  onFetchError,
}: SavedLocationItemProps) {
  const tempUnit = location.units === 'metric' ? '°C' : '°F';

  useLocationRefetch(location, onFetchSuccess, onFetchError);

  return (
    <li className="saved-item">
      <h3>{location.name}</h3>

      {location.status === 'loading' && <output>Updating...</output>}

      {location.weather && (
        <p>
          <span aria-label={`Temperature for ${location.name}`}>
            {Math.round(location.weather.tempC)}
          </span>
          {tempUnit}
        </p>
      )}

      {location.status === 'error' && location.error && <p role="alert">{location.error}</p>}

      <button
        type="button"
        onClick={() => onRefetch(location.id)}
        disabled={location.status === 'loading'}
      >
        Refetch
      </button>
      <button type="button" onClick={() => onRemove(location.id)}>
        Remove
      </button>
    </li>
  );
}
