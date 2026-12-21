import { render, screen } from '@testing-library/react';
import { App } from './App';
import { MemoryRouter } from 'react-router';
import { vi } from 'vitest';

describe('App', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the catalog page at the root route', () => {
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise(() => {})));

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
  });

  it('renders the about page at the about route', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /about the author/iu })).toBeInTheDocument();
  });

  it('renders 404 page for an unknown route', () => {
    render(
      <MemoryRouter initialEntries={['/unknown']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /404 page/iu })).toBeInTheDocument();
  });

  it('has a return link to / on 404 page', () => {
    render(
      <MemoryRouter initialEntries={['/unknown']}>
        <App />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: 'Back to catalog' });
    expect(link).toHaveAttribute('href', '/');
  });
});
