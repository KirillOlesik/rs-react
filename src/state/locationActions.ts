import type { SavedLocation } from '../types';

export interface AddLocationAction {
  type: 'ADD_LOCATION';
  payload: SavedLocation;
}

export interface RemoveLocationAction {
  type: 'REMOVE_LOCATION';
  payload: { id: string };
}

export interface FetchStartAction {
  type: 'FETCH_START';
  payload: { id: string };
}

export interface FetchSuccessAction {
  type: 'FETCH_SUCCESS';
  payload: {
    id: string;
    weather: SavedLocation['weather'];
  };
}

export interface FetchErrorAction {
  type: 'FETCH_ERROR';
  payload: {
    id: string;
    error: string;
  };
}

export type LocationAction =
  | AddLocationAction
  | RemoveLocationAction
  | FetchStartAction
  | FetchSuccessAction
  | FetchErrorAction;
