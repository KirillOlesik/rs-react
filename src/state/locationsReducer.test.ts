import { describe, it, expect } from 'vitest';
import { locationsReducer } from './locationsReducer';
import type { LocationAction } from './locationActions';
import type { SavedLocation } from '../types';

const makeLoc = (overrides: Partial<SavedLocation> = {}): SavedLocation => ({
  id: '1',
  name: 'Test City',
  latitude: 0,
  longitude: 0,
  units: 'metric',
  status: 'idle',
  ...overrides,
});

describe('locationsReducer - Add and Remove', () => {
  it('ADD_LOCATION appends to empty array', () => {
    const action: LocationAction = {
      type: 'ADD_LOCATION',
      payload: makeLoc({ id: '1', status: 'success' }),
    };
    const result = locationsReducer([], action);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('REMOVE_LOCATION removes the correct item', () => {
    const state = [makeLoc({ id: '1' }), makeLoc({ id: '2' })];
    const action: LocationAction = {
      type: 'REMOVE_LOCATION',
      payload: { id: '1' },
    };
    const result = locationsReducer(state, action);

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
    expect(result).not.toBe(state);
  });
});

describe('locationsReducer - Fetch Lifecycle', () => {
  it('FETCH_START changes status to loading and clears error', () => {
    const state = [makeLoc({ id: '1', status: 'success', error: 'old error' })];
    const action: LocationAction = {
      type: 'FETCH_START',
      payload: { id: '1' },
    };
    const result = locationsReducer(state, action);

    expect(result[0].status).toBe('loading');
    expect(result[0].error).toBeUndefined();
    expect(result).not.toBe(state);
  });

  it('FETCH_SUCCESS updates weather and status', () => {
    const state = [makeLoc({ id: '1', status: 'loading' })];
    const weather = { tempC: 25, code: 0, fetchedAt: 123456 };
    const action: LocationAction = {
      type: 'FETCH_SUCCESS',
      payload: { id: '1', weather },
    };
    const result = locationsReducer(state, action);

    expect(result[0].status).toBe('success');
    expect(result[0].weather).toEqual(weather);
    expect(result[0].error).toBeUndefined();
  });

  it('FETCH_ERROR sets error status and message', () => {
    const state = [makeLoc({ id: '1', status: 'loading' })];
    const action: LocationAction = {
      type: 'FETCH_ERROR',
      payload: { id: '1', error: 'Network failed' },
    };
    const result = locationsReducer(state, action);

    expect(result[0].status).toBe('error');
    expect(result[0].error).toBe('Network failed');
  });
});
