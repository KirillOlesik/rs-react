import { useState } from 'react';
import type { Units } from '../types';

interface SearchBarProps {
  onSearch: (city: string, units: Units) => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading = false }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) return;
    onSearch(trimmed, units);
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar glass-card">
      <div className="search-field search-field--city">
        <label htmlFor="city-input">City</label>
        <input
          id="city-input"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          aria-label="City name"
        />
      </div>

      <div className="search-field search-field--units">
        <label htmlFor="units-select">Units</label>
        <select
          id="units-select"
          value={units}
          onChange={(e) => setUnits(e.target.value as Units)}
          aria-label="Units"
        >
          <option value="metric">Metric (°C)</option>
          <option value="imperial">Imperial (°F)</option>
        </select>
      </div>

      <button type="submit" className="btn btn--primary" disabled={isLoading || !city.trim()}>
        Search
      </button>
    </form>
  );
}
