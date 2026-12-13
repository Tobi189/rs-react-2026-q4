import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';

import CrashButton from './CrashButton';
import ErrorBoundary from './ErrorBoundary';

afterEach(() => vi.restoreAllMocks());

it('shows a fallback, logs the error, and allows a retry', async () => {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
  const user = userEvent.setup();

  render(
    <ErrorBoundary>
      <CrashButton />
    </ErrorBoundary>,
  );

  await user.click(screen.getByRole('button', { name: 'Test Error Boundary' }));
  expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument();
  expect(consoleError).toHaveBeenCalledWith(
    'Weather dashboard error:',
    expect.objectContaining({ message: 'Test error from the dashboard' }),
    expect.any(Object),
  );

  await user.click(screen.getByRole('button', { name: 'Try again' }));
  expect(screen.getByRole('button', { name: 'Test Error Boundary' })).toBeInTheDocument();
});
