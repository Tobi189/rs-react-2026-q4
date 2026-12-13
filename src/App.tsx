import { useEffect, useState } from 'react';

import SearchBar from './components/SearchBar';
import SearchResult from './components/SearchResult';
import { type SavedLocation, SavedReducer } from './SavedLocations';
import SavedLocationsComponent from './components/SavedLocations';
import { useLocalStorage } from './useLocalStorage';
import CrashButton from './components/CrashButton';

type CurrentResult = {
  name: string;
  latitude: number;
  longitude: number;
  units: 'metric' | 'imperial';
  temperature: number;
  code: number;
  fetchedAt: number;
};

export function App() {
  const [submittedSearch, setSubmittedSearch] = useState<{
    city: string;
    units: 'metric' | 'imperial';
  } | null>(null);

  const [currentResult, setCurrentResult] = useState<CurrentResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [saved, dispatch] = useLocalStorage('saved-locations', SavedReducer, []);

  useEffect(() => {
    dispatch({ type: 'reset-interrupted' });
  }, [dispatch]);

  useEffect(() => {
    if (submittedSearch === null) return;

    const { city, units } = submittedSearch;
    const controller = new AbortController();

    async function loadWeather() {
      try {
        const locationUrl = new URL('https://geocoding-api.open-meteo.com/v1/search');
        locationUrl.searchParams.set('name', city);
        locationUrl.searchParams.set('count', '1');

        const locationResponse = await fetch(locationUrl, { signal: controller.signal });
        if (!locationResponse.ok) {
          throw new Error('Could not look up the city. Please try again.');
        }

        const locationData = (await locationResponse.json()) as {
          results?: Array<{ name: string; latitude: number; longitude: number }>;
        };
        const location = locationData.results?.[0];
        if (!location) {
          throw new Error('City not found. Try another name.');
        }

        const weatherUrl = new URL('https://api.open-meteo.com/v1/forecast');
        weatherUrl.searchParams.set('latitude', String(location.latitude));
        weatherUrl.searchParams.set('longitude', String(location.longitude));
        weatherUrl.searchParams.set('current', 'temperature_2m,weather_code');
        weatherUrl.searchParams.set(
          'temperature_unit',
          units === 'metric' ? 'celsius' : 'fahrenheit',
        );

        const weatherResponse = await fetch(weatherUrl, { signal: controller.signal });
        if (!weatherResponse.ok) {
          throw new Error('Could not load weather. Please try again.');
        }

        const weatherData = (await weatherResponse.json()) as {
          current?: { temperature_2m?: number; weather_code?: number };
        };

        const current = weatherData.current;
        const temperature = current?.temperature_2m;
        const code = current?.weather_code;

        if (typeof temperature !== 'number' || typeof code !== 'number') {
          throw new TypeError('Weather data was incomplete.');
        }

        if (!controller.signal.aborted) {
          setCurrentResult({
            name: location.name,
            latitude: location.latitude,
            longitude: location.longitude,
            units,
            temperature,
            code,
            fetchedAt: Date.now(),
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setErrorMessage(
            error instanceof Error && error.message === 'City not found. Try another name.'
              ? error.message
              : 'Could not load weather. Check your connection and try again.',
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadWeather();
    return () => controller.abort();
  }, [submittedSearch]);

  function saveCurrentResult() {
    if (currentResult === null) return;

    const location: SavedLocation = {
      id: crypto.randomUUID(),
      name: currentResult.name,
      latitude: currentResult.latitude,
      longitude: currentResult.longitude,
      units: currentResult.units,
      status: 'success',
      weather: {
        tempC:
          currentResult.units === 'metric'
            ? currentResult.temperature
            : ((currentResult.temperature - 32) * 5) / 9,
        code: currentResult.code,
        fetchedAt: currentResult.fetchedAt,
      },
    };

    dispatch({ type: 'add', location });
  }
  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar
        onSearch={(city, units) => {
          setCurrentResult(null);
          setErrorMessage('');
          setLoading(true);
          setSubmittedSearch({ city, units });
        }}
      />

      {submittedSearch === null && <p>Search for a city to see its weather.</p>}
      {submittedSearch !== null && loading && <output>Loading weather…</output>}
      {submittedSearch !== null && !loading && errorMessage && <p role="alert">{errorMessage}</p>}
      {submittedSearch !== null && !loading && !errorMessage && currentResult !== null && (
        <>
          <SearchResult
            city={currentResult.name}
            temperature={currentResult.temperature}
            weatherCode={currentResult.code}
            units={currentResult.units}
            fetchedAt={currentResult.fetchedAt}
          />
          <button type="button" onClick={saveCurrentResult}>
            Save location
          </button>
        </>
      )}

      <section className="saved-section">
        <h2>Saved locations</h2>
        <SavedLocationsComponent
          locations={saved}
          onRemove={(id) => dispatch({ type: 'remove', id })}
          dispatch={dispatch}
        />
      </section>
      <CrashButton />
    </main>
  );
}
