import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacter, getCharacters } from '../../api/characters';
import { AppRoutes } from '../../routes';

vi.mock('../../api/characters', () => ({
  getCharacters: vi.fn(),
  getCharacter: vi.fn(),
}));

const mockedGetCharacters = vi.mocked(getCharacters);
const mockedGetCharacter = vi.mocked(getCharacter);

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

describe('CharacterDetail (master-detail via Outlet)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedGetCharacters.mockResolvedValue({
      info: { count: 60, pages: 3, next: null, prev: null },
      results: [{ id: 1, name: 'Rick' }] as never,
    });
    mockedGetCharacter.mockResolvedValue(null);
  });

  it('opens detail beside list and closes back preserving search', async () => {
    mockedGetCharacter.mockResolvedValue({
      id: 5,
      name: 'Jerry Smith',
      status: 'Alive',
      species: 'Human',
      gender: 'Male',
      origin: { name: 'Earth (C-137)' },
      location: { name: 'Citadel of Ricks' },
      episode: ['https://rickandmortyapi.com/api/episode/1'],
      image: 'https://example.com/jerry.jpg',
    });

    renderAt('/character/5?page=2&search=rick');

    expect(await screen.findByRole('heading', { name: 'Jerry Smith' })).toBeInTheDocument();
    const closeBtn = screen.getByRole('button', { name: 'Закрыть' });
    expect(closeBtn).toBeInTheDocument();

    fireEvent.click(closeBtn);

    await waitFor(() =>
      expect(screen.getByTestId('location')).toHaveTextContent('/?page=2&search=rick'),
    );
    expect(screen.queryByRole('region', { name: 'Детали персонажа' })).not.toBeInTheDocument();
  });

  it('shows "Персонаж не найден" when API returns null', async () => {
    mockedGetCharacter.mockResolvedValue(null);

    renderAt('/character/999');

    expect(await screen.findByText('Персонаж не найден')).toBeInTheDocument();
  });
  it('shows error message when character request fails', async () => {
    mockedGetCharacter.mockRejectedValueOnce(new Error('Boom'));

    renderAt('/character/5');

    expect(await screen.findByRole('alert')).toHaveTextContent('Boom');
    expect(screen.getByRole('button', { name: 'Закрыть' })).toBeInTheDocument();
  });

  it('shows close button while detail is loading', async () => {
    let resolveChar: (v: unknown) => void = () => {};
    mockedGetCharacter.mockImplementation(
      () => new Promise((resolve) => (resolveChar = resolve)) as never,
    );

    renderAt('/character/5');

    expect(screen.getByRole('button', { name: 'Закрыть' })).toBeInTheDocument();

    resolveChar({
      id: 5,
      name: 'Morty',
      status: 'Alive',
      species: 'Human',
      image: 'x',
    });
    expect(await screen.findByRole('heading', { name: 'Morty' })).toBeInTheDocument();
  });
});
