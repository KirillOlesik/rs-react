import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getCharacters } from '../../api/characters';
import { AppRoutes } from '../../routes';

vi.mock('../../api/characters', () => ({
  getCharacters: vi.fn(),
  getCharacter: vi.fn(),
}));

const mockedGetCharacters = vi.mocked(getCharacters);

function renderAt(entry: string) {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('Routing pages', () => {
  beforeEach(() => vi.clearAllMocks());

  it('renders About page', async () => {
    renderAt('/about');
    expect(await screen.findByRole('heading', { name: /about/i })).toBeInTheDocument();
  });

  it('renders 404 for unknown route', async () => {
    renderAt('/unknown-route');
    expect(await screen.findByText(/404/i)).toBeInTheDocument();
  });

  it('shows empty state when search has no results', async () => {
    mockedGetCharacters.mockResolvedValue({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });

    renderAt('/?search=zzzzz');
    expect(await screen.findByText('Ничего не найдено')).toBeInTheDocument();
  });

  it('syncs pagination/search from URL and calls API with params', async () => {
    mockedGetCharacters.mockResolvedValue({
      info: { count: 40, pages: 3, next: null, prev: null },
      results: [{ id: 1, name: 'Rick' }] as never,
    });

    renderAt('/?page=2&search=rick');

    await waitFor(() =>
      expect(mockedGetCharacters).toHaveBeenCalledWith(2, 'rick', expect.any(Object)),
    );
    expect(await screen.findByText('Rick')).toBeInTheDocument();
  });
});
