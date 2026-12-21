import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacters } from '../../api/characters';
import { AppRoutes } from '../../routes';

vi.mock('../../api/characters', () => ({
  getCharacters: vi.fn(),
  getCharacter: vi.fn().mockResolvedValue(null),
}));

const mockedGetCharacters = vi.mocked(getCharacters);

function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname + location.search}</div>;
}

function renderAt(entry: string) {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <AppRoutes />
      <LocationDisplay />
    </MemoryRouter>,
  );
}

describe('Catalog interactions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedGetCharacters.mockResolvedValue({
      info: { count: 60, pages: 3, next: null, prev: null },
      results: [
        { id: 1, name: 'Rick' },
        { id: 2, name: 'Morty' },
      ] as never,
    });
  });

  it('typing in search updates URL and resets page to 1', async () => {
    renderAt('/?page=2&search=old');
    await screen.findByText('Rick');

    const input = screen.getByLabelText('Поиск персонажей');
    fireEvent.change(input, { target: { value: 'rick' } });

    await waitFor(() =>
      expect(screen.getByTestId('location')).toHaveTextContent('/?page=1&search=rick'),
    );
  });

  it('clicking next page updates URL and preserves search', async () => {
    renderAt('/?page=1&search=rick');
    await screen.findByText('Rick');

    const nextBtn = screen.getByRole('button', {
      name: /next|вперёд|След/i,
    });
    fireEvent.click(nextBtn);

    await waitFor(() =>
      expect(screen.getByTestId('location')).toHaveTextContent('/?page=2&search=rick'),
    );
  });

  it('clicking prev page updates URL', async () => {
    renderAt('/?page=2&search=rick');
    await screen.findByText('Rick');

    const prevBtn = screen.getByRole('button', {
      name: /prev|назад|Пред/i,
    });
    fireEvent.click(prevBtn);

    await waitFor(() =>
      expect(screen.getByTestId('location')).toHaveTextContent('/?page=1&search=rick'),
    );
  });

  it('renders ErrorMessage when API fails', async () => {
    mockedGetCharacters.mockRejectedValueOnce(new Error('Network down'));

    renderAt('/');

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Network down');
    expect(alert).toHaveTextContent('Ошибка:');
  });
});
