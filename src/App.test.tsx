import { render, screen } from '@testing-library/react';
import { App } from './App';

import { MemoryRouter } from 'react-router';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
describe('App', () => {
  it('renders the catalog page at the root route', () => {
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
    expect(screen.getByRole('heading', { name: /this is about page/iu })).toBeInTheDocument();
  });

  it('renders 404 page for an unknown route', () => {
    render(
      <MemoryRouter initialEntries={['/unknown']}>
        <App />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: /404 page/iu })).toBeInTheDocument();
  });
});
