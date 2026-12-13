import { useEffect, useState, type Dispatch } from 'react';

import type { SavedAction, SavedLocation } from '../SavedLocations';
import SearchResult from './SearchResult';

type Props = {
  location: SavedLocation;
  onRemove: (id: string) => void;
  dispatch: Dispatch<SavedAction>;
};

export default function SavedLocationItem({ location, onRemove, dispatch }: Props) {
  const [refreshCount, setRefreshCount] = useState(0);
  const { id, name, latitude, longitude, units, weather, status, error } = location;

  useEffect(() => {
    if (refreshCount === 0) return;

    const controller = new AbortController();
    dispatch({ type: 'refresh-start', id });

    async function refreshWeather() {
      try {
        const url = new URL('https://api.open-meteo.com/v1/forecast');
        url.searchParams.set('latitude', String(latitude));
        url.searchParams.set('longitude', String(longitude));
        url.searchParams.set('current', 'temperature_2m,weather_code');
        url.searchParams.set('temperature_unit', 'celsius');

        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('Could not refresh weather.');

        const data = (await response.json()) as {
          current?: { temperature_2m?: number; weather_code?: number };
        };
        const tempC = data.current?.temperature_2m;
        const code = data.current?.weather_code;
        if (typeof tempC !== 'number' || typeof code !== 'number') {
          throw new TypeError('Weather data was incomplete.');
        }

        if (!controller.signal.aborted) {
          dispatch({
            type: 'refresh-success',
            id,
            weather: { tempC, code, fetchedAt: Date.now() },
          });
        }
      } catch {
        if (!controller.signal.aborted) {
          dispatch({ type: 'refresh-error', id, error: 'Could not refresh weather. Try again.' });
        }
      }
    }

    void refreshWeather();
    return () => controller.abort();
  }, [refreshCount, id, latitude, longitude, dispatch]);

  return (
    <li>
      {weather ? (
        <SearchResult
          city={name}
          temperature={
            units === 'metric' ? weather.tempC : Math.round((weather.tempC * 1.8 + 32) * 10) / 10
          }
          weatherCode={weather.code}
          units={units}
          fetchedAt={weather.fetchedAt}
        />
      ) : (
        <p>Weather not available yet for {name}.</p>
      )}
      {status === 'loading' && <output>Refreshing {name}…</output>}
      {status === 'error' && error && <p role="alert">{error}</p>}
      <button
        type="button"
        disabled={status === 'loading'}
        onClick={() => setRefreshCount((count) => count + 1)}
      >
        Refresh
      </button>
      <button type="button" onClick={() => onRemove(id)}>
        Remove
      </button>
    </li>
  );
}
