import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppRoutes } from './routes';

vi.mock('./api/characters', () => ({
  getCharacters: vi.fn().mockResolvedValue({
    info: { count: 0, pages: 0, next: null, prev: null },
    results: [],
  }),
  getCharacter: vi.fn().mockResolvedValue(null),
}));

describe('App', () => {
  it('renders catalog page with navigation and search', async () => {
    render(
      <MemoryRouter>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Characters' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByLabelText('Поиск персонажей')).toBeInTheDocument();
    expect(await screen.findByText('Ничего не найдено')).toBeInTheDocument();
  });
});
