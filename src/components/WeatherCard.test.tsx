import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WeatherCard } from './WeatherCard';
import type { SearchWeather } from '../hooks/useWeatherSearch';

const baseData: SearchWeather = {
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  weather: { tempC: 21.6, code: 1, fetchedAt: 123 },
};

describe('WeatherCard', () => {
  it('renders name and rounded metric temperature', () => {
    render(<WeatherCard data={baseData} onSave={vi.fn()} />);
    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
    expect(screen.getByLabelText(/temperature/iu)).toHaveTextContent('22');
    expect(screen.getByText('°C')).toBeInTheDocument();
  });

  it('renders imperial unit and calls onSave', async () => {
    const user = userEvent.setup();
    const onSave = vi.fn();
    render(<WeatherCard data={{ ...baseData, units: 'imperial' }} onSave={onSave} />);
    expect(screen.getByText('°F')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /save/iu }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
