import { useEffect, useState } from 'react';

import SearchBar from './components/SearchBar';
import SearchResult from './components/SearchResult';

export function App() {
  const [submittedSearch, setSubmittedSearch] = useState<{
    city: string;
    units: 'metric' | 'imperial';
  } | null>(null);
  const [temperature, setTemperature] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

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
          results?: Array<{ latitude: number; longitude: number }>;
        };
        const location = locationData.results?.[0];
        if (!location) {
          throw new Error('City not found. Try another name.');
        }

        const weatherUrl = new URL('https://api.open-meteo.com/v1/forecast');
        weatherUrl.searchParams.set('latitude', String(location.latitude));
        weatherUrl.searchParams.set('longitude', String(location.longitude));
        weatherUrl.searchParams.set('current', 'temperature_2m');
        weatherUrl.searchParams.set(
          'temperature_unit',
          units === 'metric' ? 'celsius' : 'fahrenheit',
        );

        const weatherResponse = await fetch(weatherUrl, { signal: controller.signal });
        if (!weatherResponse.ok) {
          throw new Error('Could not load weather. Please try again.');
        }

        const weatherData = (await weatherResponse.json()) as {
          current?: { temperature_2m?: number };
        };
        const value = weatherData.current?.temperature_2m;
        if (typeof value !== 'number') {
          throw new TypeError('Temperature was missing from the weather response.');
        }

        if (!controller.signal.aborted) setTemperature(value);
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

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar
        onSearch={(city, units) => {
          setTemperature(null);
          setErrorMessage('');
          setLoading(true);
          setSubmittedSearch({ city, units });
        }}
      />

      {submittedSearch === null && <p>Search for a city to see its weather.</p>}
      {submittedSearch !== null && loading && <output>Loading weather…</output>}
      {submittedSearch !== null && !loading && errorMessage && <p role="alert">{errorMessage}</p>}
      {submittedSearch !== null && !loading && !errorMessage && temperature !== null && (
        <SearchResult
          city={submittedSearch.city}
          temperature={temperature}
          units={submittedSearch.units}
        />
      )}
    </main>
  );
}
