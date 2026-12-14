import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SavedLocationItem } from './SavedLocationItem';
import type { SavedLocation } from '../types';

vi.mock('../hooks/useLocationRefetch', () => ({
  useLocationRefetch: vi.fn(),
}));

const base: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  weather: { tempC: 20.4, code: 0, fetchedAt: 1 },
  status: 'success',
};

describe('SavedLocationItem - display', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders name, temperature, and handles buttons', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const onRefetch = vi.fn();
    render(
      <SavedLocationItem
        location={base}
        onRemove={onRemove}
        onRefetch={onRefetch}
        onFetchSuccess={vi.fn()}
        onFetchError={vi.fn()}
      />,
    );
    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByLabelText(/temperature for london/iu)).toHaveTextContent('20');
    await user.click(screen.getByRole('button', { name: /refetch/iu }));
    await user.click(screen.getByRole('button', { name: /remove/iu }));
    expect(onRefetch).toHaveBeenCalledWith('1');
    expect(onRemove).toHaveBeenCalledWith('1');
  });
});

describe('SavedLocationItem - states', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows loading and error states', () => {
    const { rerender } = render(
      <SavedLocationItem
        location={{ ...base, status: 'loading' }}
        onRemove={vi.fn()}
        onRefetch={vi.fn()}
        onFetchSuccess={vi.fn()}
        onFetchError={vi.fn()}
      />,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Updating...');
    expect(screen.getByRole('button', { name: /refetch/iu })).toBeDisabled();

    rerender(
      <SavedLocationItem
        location={{ ...base, status: 'error', error: 'Network failed' }}
        onRemove={vi.fn()}
        onRefetch={vi.fn()}
        onFetchSuccess={vi.fn()}
        onFetchError={vi.fn()}
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Network failed');
  });
});
