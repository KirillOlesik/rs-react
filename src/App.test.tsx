import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import * as weatherHook from './hooks/useWeatherSearch';
import * as savedHook from './hooks/useSavedLocations';

vi.mock('./hooks/useWeatherSearch');
vi.mock('./hooks/useSavedLocations');

const mockSaved = {
  locations: [],
  addLocation: vi.fn(),
  removeLocation: vi.fn(),
  refetchLocation: vi.fn(),
  refetchSuccess: vi.fn(),
  refetchError: vi.fn(),
};

const searchResult: weatherHook.SearchWeather = {
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  weather: { tempC: 20, code: 0, fetchedAt: 1 },
};

describe('App - status states', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(savedHook.useSavedLocations).mockReturnValue(mockSaved);
  });

  it('shows loading and error states', () => {
    vi.mocked(weatherHook.useWeatherSearch).mockReturnValue({
      status: 'loading',
      result: null,
      error: null,
      search: vi.fn(),
    });
    const { rerender } = render(<App />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading...');

    vi.mocked(weatherHook.useWeatherSearch).mockReturnValue({
      status: 'error',
      result: null,
      error: 'City not found',
      search: vi.fn(),
    });
    rerender(<App />);
    expect(screen.getByRole('alert')).toHaveTextContent('City not found');
  });
});

describe('App - success and save', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(savedHook.useSavedLocations).mockReturnValue(mockSaved);
  });

  it('renders weather and saves location', async () => {
    const user = userEvent.setup();
    vi.mocked(weatherHook.useWeatherSearch).mockReturnValue({
      status: 'success',
      result: searchResult,
      error: null,
      search: vi.fn(),
    });
    render(<App />);
    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /save/iu }));
    expect(mockSaved.addLocation).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'London',
        status: 'success',
        units: 'metric',
      }),
    );
  });
});
