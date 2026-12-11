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
    <form onSubmit={handleSubmit}>
      <label htmlFor="city-input">City</label>
      <input
        id="city-input"
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        aria-label="City name"
      />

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

      <button type="submit" disabled={isLoading || !city.trim()}>
        Search
      </button>
    </form>
  );
}
