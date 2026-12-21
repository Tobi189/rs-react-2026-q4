import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Catalog from './Catalog';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { App } from '../App';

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

describe('Search', () => {
  it('updates the URL and resets pagination when searching', async () => {
    const user = userEvent.setup();

    mockFetch.mockImplementation(() =>
      Promise.resolve(
        Response.json({
          ...catalogData,
          info: {
            count: 40,
            pages: 2,
            next: null,
            prev: '?page=1',
          },
        }),
      ),
    );

    render(
      <MemoryRouter initialEntries={['/?page=2']}>
        <Catalog />
        <CurrentUrl />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByLabelText('Current URL')).toHaveTextContent('?page=2');

    const input = screen.getByRole('searchbox', {
      name: 'Search characters',
    });

    await user.type(input, 'rick');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    const currentUrl = screen.getByLabelText('Current URL');

    expect(currentUrl).toHaveTextContent('page=1');
    expect(currentUrl).toHaveTextContent('search=rick');
  });
});

describe('Search from the URL', () => {
  it('loads a search from the URL and restores all results when cleared', async () => {
    const user = userEvent.setup();

    mockFetch.mockImplementation((url: string) => {
      const name = new URL(url).searchParams.get('name');

      if (name === null) return Promise.resolve(Response.json(catalogData));
      if (name !== 'rick') throw new Error('Unexpected search');

      return Promise.resolve(
        Response.json({
          results: [catalogData.results[0]],
          info: { ...catalogData.info, count: 1 },
        }),
      );
    });

    render(
      <MemoryRouter initialEntries={['/?page=1&search=rick']}>
        <Catalog />
        <CurrentUrl />
      </MemoryRouter>,
    );

    const input = screen.getByRole('searchbox', { name: 'Search characters' });

    expect(input).toHaveValue('rick');
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.queryByText('Morty Smith')).not.toBeInTheDocument();

    await user.clear(input);
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
    expect(screen.getByLabelText('Current URL')).toHaveTextContent(/^\?page=1$/u);
  });
});

it('opens and closes character details', async () => {
  const user = userEvent.setup();

  const rick = {
    ...catalogData.results[0],
    gender: 'Male',
    origin: { name: 'Earth' },
    location: { name: 'Citadel' },
    episode: ['1', '2'],
  };

  mockFetch.mockImplementation((url: string) => {
    const data = url.endsWith('/character/1') ? rick : catalogData;
    return Promise.resolve(Response.json(data));
  });

  render(
    <MemoryRouter initialEntries={['/?page=1']}>
      <App />
    </MemoryRouter>,
  );

  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();

  await user.click(await screen.findByText('Rick Sanchez'));

  expect(await screen.findByText('Origin: Earth')).toBeInTheDocument();
  expect(screen.getByText('Morty Smith')).toBeInTheDocument();

  await user.click(screen.getByRole('link', { name: /close/iu }));

  expect(screen.queryByRole('complementary')).not.toBeInTheDocument();
});
