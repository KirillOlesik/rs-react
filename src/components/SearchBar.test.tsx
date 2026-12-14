import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBar } from './SearchBar';

describe('SearchBar - submit', () => {
  it('calls onSearch with trimmed city and selected units', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} isLoading={false} />);

    await user.type(screen.getByLabelText(/city/iu), '  London  ');
    await user.selectOptions(screen.getByLabelText(/units/iu), 'imperial');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).toHaveBeenCalledWith('London', 'imperial');
  });
});

describe('SearchBar - disabled', () => {
  it('disables submit when input empty or loading', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<SearchBar onSearch={vi.fn()} isLoading={false} />);
    expect(screen.getByRole('button', { name: /search/iu })).toBeDisabled();

    await user.type(screen.getByLabelText(/city/iu), 'Paris');
    expect(screen.getByRole('button', { name: /search/iu })).toBeEnabled();

    rerender(<SearchBar onSearch={vi.fn()} isLoading />);
    expect(screen.getByRole('button', { name: /search/iu })).toBeDisabled();
  });
});
