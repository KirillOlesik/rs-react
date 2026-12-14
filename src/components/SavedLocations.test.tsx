import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SavedLocations } from './SavedLocations';
import type { SavedLocation } from '../types';

vi.mock('./SavedLocationItem', () => ({
  SavedLocationItem: ({ location }: { location: SavedLocation }) => <li>{location.name}</li>,
}));

const loc: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 0,
  longitude: 0,
  units: 'metric',
  status: 'idle',
};

describe('SavedLocations', () => {
  it('renders empty message', () => {
    render(
      <SavedLocations
        locations={[]}
        onRemove={vi.fn()}
        onRefetch={vi.fn()}
        onFetchSuccess={vi.fn()}
        onFetchError={vi.fn()}
      />,
    );
    expect(screen.getByText(/no saved locations/iu)).toBeInTheDocument();
  });

  it('renders list items', () => {
    render(
      <SavedLocations
        locations={[loc]}
        onRemove={vi.fn()}
        onRefetch={vi.fn()}
        onFetchSuccess={vi.fn()}
        onFetchError={vi.fn()}
      />,
    );
    expect(screen.getByText('London')).toBeInTheDocument();
  });
});
