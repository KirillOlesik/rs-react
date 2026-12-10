import type { SavedLocation } from '../types';
import type { LocationAction } from './locationActions';

export function locationsReducer(state: SavedLocation[], action: LocationAction): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION': {
      return [...state, action.payload];
    }

    case 'REMOVE_LOCATION': {
      return state.filter((loc) => loc.id !== action.payload.id);
    }

    case 'FETCH_START': {
      return state.map((loc) =>
        loc.id === action.payload.id ? { ...loc, status: 'loading', error: undefined } : loc,
      );
    }

    case 'FETCH_SUCCESS': {
      return state.map((loc) =>
        loc.id === action.payload.id
          ? {
              ...loc,
              status: 'success',
              weather: action.payload.weather,
              error: undefined,
            }
          : loc,
      );
    }

    case 'FETCH_ERROR': {
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: 'error', error: action.payload.error }
          : loc,
      );
    }

    default: {
      const exhaustiveCheck: never = action;
      return exhaustiveCheck;
    }
  }
}
