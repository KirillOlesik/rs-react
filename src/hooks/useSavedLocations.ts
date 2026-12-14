import { useReducer, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { locationsReducer } from '../state/locationsReducer';
import type { SavedLocation } from '../types';

type WeatherData = NonNullable<SavedLocation['weather']>;

export function useSavedLocations() {
  const [persisted, setPersisted] = useLocalStorage<SavedLocation[]>('saved-locations', []);
  const [locations, dispatch] = useReducer(locationsReducer, persisted);

  useEffect(() => {
    setPersisted(locations);
  }, [locations, setPersisted]);

  const addLocation = useCallback((location: SavedLocation) => {
    dispatch({ type: 'ADD_LOCATION', payload: location });
  }, []);

  const removeLocation = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_LOCATION', payload: { id } });
  }, []);

  const refetchLocation = useCallback((id: string) => {
    dispatch({ type: 'FETCH_START', payload: { id } });
  }, []);

  const refetchSuccess = useCallback((id: string, weather: WeatherData) => {
    dispatch({ type: 'FETCH_SUCCESS', payload: { id, weather } });
  }, []);

  const refetchError = useCallback((id: string, error: string) => {
    dispatch({ type: 'FETCH_ERROR', payload: { id, error } });
  }, []);

  return {
    locations,
    addLocation,
    removeLocation,
    refetchLocation,
    refetchSuccess,
    refetchError,
  };
}
