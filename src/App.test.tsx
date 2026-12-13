import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, describe, vi } from 'vitest';

import { App } from './App';

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

async function searchFor(city: string, units: 'metric' | 'imperial' = 'metric') {
  const user = userEvent.setup();
  await user.type(screen.getByRole('textbox', { name: 'City' }), city);
  if (units === 'imperial') {
    await user.selectOptions(screen.getByRole('combobox', { name: 'Units' }), 'imperial');
  }
  await user.click(screen.getByRole('button', { name: 'Search' }));
  return user;
}

function storeTbilisi(status: 'success' | 'loading' = 'success') {
  localStorage.setItem(
    'saved-locations',
    JSON.stringify([
      {
        id: 'tbilisi',
        name: 'Tbilisi',
        latitude: 41.72,
        longitude: 44.79,
        units: 'metric',
        status,
        weather: { tempC: 12, code: 3, fetchedAt: 100 },
      },
    ]),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe('App search', () => {
  it('shows loading, then the city and its metric temperature', async () => {
    let finishLookup!: (response: Response) => void;
    const lookup = new Promise<Response>((resolve) => {
      finishLookup = resolve;
    });
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockReturnValueOnce(lookup)
      .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: 14.5, weather_code: 0 } }));
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    await searchFor('Tbilisi');
    expect(screen.getByRole('status')).toHaveTextContent('Loading weather');

    finishLookup(
      jsonResponse({ results: [{ name: 'Tbilisi', latitude: 41.72, longitude: 44.79 }] }),
    );
    expect(await screen.findByRole('heading', { name: 'Tbilisi' })).toBeInTheDocument();
    expect(screen.getByText('Current temperature: 14.5°C')).toBeInTheDocument();
    expect(screen.getByText('Weather code: 0')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    const lookupUrl = new URL(String(fetchMock.mock.calls[0]?.[0]));
    const weatherUrl = new URL(String(fetchMock.mock.calls[1]?.[0]));
    expect(lookupUrl.searchParams.get('name')).toBe('Tbilisi');
    expect(weatherUrl.searchParams.get('latitude')).toBe('41.72');
    expect(weatherUrl.searchParams.get('longitude')).toBe('44.79');
    expect(weatherUrl.searchParams.get('temperature_unit')).toBe('celsius');
    expect(weatherUrl.searchParams.get('current')).toBe('temperature_2m,weather_code');
  });

  it('uses imperial units and displays a zero-degree temperature', async () => {
    vi.stubGlobal('crypto', { randomUUID: () => 'new-york-id' });
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({ results: [{ name: 'New York', latitude: 40.71, longitude: -74.01 }] }),
      )
      .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: 0, weather_code: 0 } }));
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    await searchFor('New York', 'imperial');
    expect(await screen.findByText('Current temperature: 0°F')).toBeInTheDocument();
    expect(new URL(String(fetchMock.mock.calls[1]?.[0])).searchParams.get('temperature_unit')).toBe(
      'fahrenheit',
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Save location' }));
    expect(screen.getAllByText('Current temperature: 0°F')).toHaveLength(2);
  });

  it('saves the current city and removes it from the saved list', async () => {
    vi.stubGlobal('crypto', { randomUUID: () => 'tbilisi-id' });
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({ results: [{ name: 'Tbilisi', latitude: 41.72, longitude: 44.79 }] }),
      )
      .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: 14.5, weather_code: 0 } }));
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    const user = await searchFor('Tbilisi');
    await screen.findByRole('button', { name: 'Save location' });

    await user.click(screen.getByRole('button', { name: 'Save location' }));
    expect(screen.getAllByRole('heading', { name: 'Tbilisi' })).toHaveLength(2);
    expect(screen.getByRole('listitem')).toHaveTextContent('Current temperature: 14.5°C');

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Tbilisi' })).toBeInTheDocument();
  });

  it('shows a useful message when no city matches', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValueOnce(jsonResponse({ results: [] }));
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    await searchFor('NotARealCity');
    expect(await screen.findByRole('alert')).toHaveTextContent('City not found');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Current temperature/u)).not.toBeInTheDocument();
  });

  it('shows a readable error when the network fails', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockRejectedValueOnce(new TypeError('Failed to fetch'));
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    await searchFor('Tbilisi');
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Could not load weather. Check your connection and try again.',
    );
  });

  it('keeps the latest result if an older request finishes later', async () => {
    let finishOldWeather!: (response: Response) => void;
    const oldWeather = new Promise<Response>((resolve) => {
      finishOldWeather = resolve;
    });
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({ results: [{ name: 'Tbilisi', latitude: 41.72, longitude: 44.79 }] }),
      )
      .mockReturnValueOnce(oldWeather)
      .mockResolvedValueOnce(
        jsonResponse({ results: [{ name: 'London', latitude: 51.51, longitude: -0.13 }] }),
      )
      .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: 12, weather_code: 3 } }));
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    const user = await searchFor('Tbilisi');
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    await user.clear(screen.getByRole('textbox', { name: 'City' }));
    await user.type(screen.getByRole('textbox', { name: 'City' }), 'London');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(await screen.findByText('Current temperature: 12°C')).toBeInTheDocument();

    expect(fetchMock.mock.calls[1]?.[1]?.signal?.aborted).toBe(true);
    await act(async () => {
      finishOldWeather(jsonResponse({ current: { temperature_2m: 99, weather_code: 0 } }));
      await oldWeather;
    });
    expect(screen.queryByText('Current temperature: 99°C')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
  });

  it('does not search for an empty city', async () => {
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    const user = userEvent.setup();
    await user.type(screen.getByRole('textbox', { name: 'City' }), '   ');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByText('Search for a city to see its weather.')).toBeInTheDocument();
  });

  it('restores a saved city after the app remounts', async () => {
    vi.stubGlobal('crypto', { randomUUID: () => 'tbilisi-id' });
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({ results: [{ name: 'Tbilisi', latitude: 41.72, longitude: 44.79 }] }),
      )
      .mockResolvedValueOnce(jsonResponse({ current: { temperature_2m: 14.5, weather_code: 0 } }));
    vi.stubGlobal('fetch', fetchMock);

    const first = render(<App />);
    const user = await searchFor('Tbilisi');
    await screen.findByRole('button', { name: 'Save location' });
    await user.click(screen.getByRole('button', { name: 'Save location' }));

    first.unmount();
    render(<App />);

    expect(screen.getByRole('listitem')).toHaveTextContent('Current temperature: 14.5°C');
  });

  it('refreshes one saved location using its coordinates', async () => {
    storeTbilisi();
    let finishRefresh!: (response: Response) => void;
    const pending = new Promise<Response>((resolve) => {
      finishRefresh = resolve;
    });
    const fetchMock = vi.fn<typeof fetch>().mockReturnValue(pending);
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(screen.getByRole('status')).toHaveTextContent('Refreshing Tbilisi');
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeDisabled();
    expect(screen.getByText('Current temperature: 12°C')).toBeInTheDocument();

    finishRefresh(jsonResponse({ current: { temperature_2m: 20, weather_code: 1 } }));
    expect(await screen.findByText('Current temperature: 20°C')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
    expect(url.searchParams.get('latitude')).toBe('41.72');
    expect(url.searchParams.get('longitude')).toBe('44.79');
    expect(url.searchParams.get('temperature_unit')).toBe('celsius');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('keeps cached weather and shows a per-item refresh error', async () => {
    storeTbilisi();
    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(new Error('offline')));

    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not refresh weather');
    expect(screen.getByText('Current temperature: 12°C')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeEnabled();
  });

  it('aborts a saved-location refresh when that item is removed', async () => {
    storeTbilisi();
    let finishRefresh!: (response: Response) => void;
    const pending = new Promise<Response>((resolve) => {
      finishRefresh = resolve;
    });
    const fetchMock = vi.fn<typeof fetch>().mockReturnValue(pending);
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(fetchMock.mock.calls[0]?.[1]?.signal?.aborted).toBe(true);

    await act(async () => {
      finishRefresh(jsonResponse({ current: { temperature_2m: 99, weather_code: 0 } }));
      await pending;
    });
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('recovers an interrupted loading status after a reload', () => {
    storeTbilisi('loading');
    render(<App />);
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeEnabled();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
