import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Catalog from './Catalog';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';

const mockFetch = vi.fn();

const catalogData = {
  results: [
    { id: 1, name: 'Rick Sanchez', species: 'Human', status: 'Alive', image: 'rick.jpeg' },
    { id: 2, name: 'Morty Smith', species: 'Human', status: 'Alive', image: 'morty.jpeg' },
  ],

  info: {
    count: 2,
    pages: 1,
    next: null,
    prev: null,
  },
};

beforeEach(() => {
  vi.stubGlobal('fetch', mockFetch);
});

afterEach(() => {
  vi.unstubAllGlobals();
  mockFetch.mockReset();
});

describe('Catalog', () => {
  it('displays characters after a successful request', async () => {
    mockFetch.mockResolvedValue(Response.json(catalogData));

    render(<Catalog />, { wrapper: MemoryRouter });

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('displays an error after unsuccessful request', async () => {
    mockFetch.mockResolvedValue(new Response(null, { status: 500 }));

    render(<Catalog />, { wrapper: MemoryRouter });

    const alert = await screen.findByRole('alert');

    expect(alert).toHaveTextContent('Failed to fetch characters: 500');
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('displays loading state while the request is still pending', () => {
    mockFetch.mockReturnValue(new Promise(() => {}));

    render(<Catalog />, { wrapper: MemoryRouter });

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });
});

function CurrentUrl() {
  const { search } = useLocation();
  return <output aria-label="Current URL">{search}</output>;
}

describe('Pagination', () => {
  it('keeps the URL and characters in sync when moving between pages', async () => {
    const user = userEvent.setup();
    mockFetch.mockImplementation((url: string) => {
      const page = new URL(url).searchParams.get('page');
      if (page !== '1' && page !== '2') throw new Error('Unexpected page');
      return Promise.resolve(
        Response.json({
          results: [catalogData.results[Number(page) - 1]],
          info: {
            count: 2,
            pages: 2,
            prev: page === '1' ? null : '?page=1',
            next: page === '2' ? null : '?page=2',
          },
        }),
      );
    });

    render(
      <MemoryRouter initialEntries={['/']}>
        <Catalog />
        <CurrentUrl />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByLabelText('Current URL')).toHaveTextContent('?page=1');
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Next page' }));
    expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
    expect(screen.queryByText('Rick Sanchez')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Current URL')).toHaveTextContent('?page=2');
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByLabelText('Current URL')).toHaveTextContent('?page=1');
  });
});
