import type { SavedLocation } from '../types';
import { SavedLocationItem } from './SavedLocationItem';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
  onFetchSuccess: (id: string, weather: NonNullable<SavedLocation['weather']>) => void;
  onFetchError: (id: string, error: string) => void;
}

export function SavedLocations({
  locations,
  onRemove,
  onRefetch,
  onFetchSuccess,
  onFetchError,
}: SavedLocationsProps) {
  if (locations.length === 0) {
    return (
      <section className="saved-panel glass-card" aria-label="Saved locations">
        <h2>Saved locations</h2>
        <p>No saved locations yet. Search and save a city.</p>
      </section>
    );
  }

  return (
    <section className="saved-panel glass-card" aria-label="Saved locations">
      <h2>Saved locations</h2>
      <ul className="saved-list">
        {locations.map((loc) => (
          <SavedLocationItem
            key={loc.id}
            location={loc}
            onRemove={onRemove}
            onRefetch={onRefetch}
            onFetchSuccess={onFetchSuccess}
            onFetchError={onFetchError}
          />
        ))}
      </ul>
    </section>
  );
}
