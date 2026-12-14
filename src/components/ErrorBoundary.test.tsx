import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ErrorBoundary } from './ErrorBoundary';
import { ErrorTrigger } from './ErrorTrigger';

describe('ErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders fallback on render error and recovers on Retry', async () => {
    const user = userEvent.setup();
    render(
      <ErrorBoundary>
        <ErrorTrigger />
      </ErrorBoundary>,
    );

    await user.click(screen.getByRole('button', { name: /trigger error/iu }));
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong.');
    expect(console.error).toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /retry/iu }));
    expect(screen.getByRole('button', { name: /trigger error/iu })).toBeInTheDocument();
  });
});
