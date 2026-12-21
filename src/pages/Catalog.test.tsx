import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import Catalog from './Catalog';

const mockFetch = vi.fn();

describe('Catalog', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    mockFetch.mockReset();
  });

  it('displays characters after a successful request', async () => {
    mockFetch.mockResolvedValue(
      Response.json({
        results: [
          { id: 1, name: 'Rick Sanchez', species: 'Human', status: 'Alive', image: 'rick.jpeg' },
          { id: 2, name: 'Morty Smith', species: 'Human', status: 'Alive', image: 'morty.jpeg' },
        ],
      }),
    );

    render(<Catalog />);

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(await screen.findByText('Morty Smith')).toBeInTheDocument();
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('displays an error after unsuccessful request', async () => {
    mockFetch.mockResolvedValue(new Response(null, { status: 500 }));

    render(<Catalog />);

    const alert = await screen.findByRole('alert');

    expect(alert).toHaveTextContent('Failed to fetch characters: 500');
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
  });

  it('displays loading state while the request is still pending', () => {
    mockFetch.mockResolvedValue(new Promise(() => {}));

    render(<Catalog />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });
});
