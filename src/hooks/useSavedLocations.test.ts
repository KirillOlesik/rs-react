import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useSavedLocations } from './useSavedLocations';
import type { SavedLocation } from '../types';

const loc: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  status: 'success',
  weather: { tempC: 20, code: 0, fetchedAt: 1 },
};

describe('useSavedLocations - add/remove', () => {
  beforeEach(() => window.localStorage.clear());

  it('adds and removes locations with persistence', () => {
    const { result } = renderHook(() => useSavedLocations());
    act(() => result.current.addLocation(loc));
    expect(result.current.locations).toHaveLength(1);
    expect(window.localStorage.getItem('saved-locations')).toContain('London');

    act(() => result.current.removeLocation('1'));
    expect(result.current.locations).toHaveLength(0);
  });
});

describe('useSavedLocations - refetch lifecycle', () => {
  beforeEach(() => window.localStorage.clear());

  it('transitions status loading -> success/error', () => {
    const { result } = renderHook(() => useSavedLocations());
    act(() => result.current.addLocation(loc));

    act(() => result.current.refetchLocation('1'));
    expect(result.current.locations[0].status).toBe('loading');

    act(() => result.current.refetchSuccess('1', { tempC: 25, code: 1, fetchedAt: 2 }));
    expect(result.current.locations[0].status).toBe('success');
    expect(result.current.locations[0].weather?.tempC).toBe(25);

    act(() => result.current.refetchLocation('1'));
    act(() => result.current.refetchError('1', 'Network failed'));
    expect(result.current.locations[0].status).toBe('error');
    expect(result.current.locations[0].error).toBe('Network failed');
  });
});
